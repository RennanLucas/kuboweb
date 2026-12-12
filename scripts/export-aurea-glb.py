import bpy, math, os
from mathutils import Vector
b=bpy
b.ops.object.select_all(action='SELECT');b.ops.object.delete(use_global=False)
sc=b.context.scene; sc.render.engine='CYCLES';sc.cycles.samples=16;sc.cycles.use_denoising=False;sc.render.resolution_x=1200;sc.render.resolution_y=770;sc.render.resolution_percentage=100;sc.render.threads_mode='FIXED';sc.render.threads=4
sc.world.color=(.13,.14,.15);sc.view_settings.view_transform='AgX'
def mat(n,c,m=0,r=.3,noise=0,scale=25):
 a=b.data.materials.new(n);a.diffuse_color=(*c,1);a.use_nodes=True
 s=a.node_tree.nodes.get('Principled BSDF');s.inputs['Base Color'].default_value=(*c,1);s.inputs['Metallic'].default_value=m;s.inputs['Roughness'].default_value=r
 if noise:
  nodes=a.node_tree.nodes;l=a.node_tree.links;t=nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=scale;t.inputs['Detail'].default_value=3
  q=nodes.new('ShaderNodeBump');q.inputs['Strength'].default_value=noise;q.inputs['Distance'].default_value=.05;l.new(t.outputs['Fac'],q.inputs['Height']);l.new(q.outputs['Normal'],s.inputs['Normal'])
 return a
steel=mat('Fine brushed steel',(.43,.48,.46),.92,.24,.16,120);pol=mat('Polished bezel',(.58,.61,.57),1,.16);brass=mat('Brushed gold',(.62,.40,.16),.84,.24);leather=mat('Espresso leather',(.025,.015,.009),0,.38,.42,36);stitch=mat('Fine silk stitching',(.19,.115,.059),0,.61)
dark=mat('Moss dial',(.027,.089,.044),.52,.29,.11,95);black=mat('Deep anthracite',(.012,.017,.012),0,.48);ruby=mat('Jewel bearing',(.22,.013,.035),.3,.22);stone=mat('Green metamorphic stone',(.026,.031,.025),.05,.62,.56,20);chalk=mat('Ivory limestone',(.51,.432,.31),0,.64,.52,25)
groups={}
def tag(o,m,g):
 o.data.materials.append(m);groups.setdefault(g,[]).append(o);return o
def bevel(o,width,seg=1):
 d=o.modifiers.new('Machined bevel','BEVEL');d.width=width;d.segments=seg;o.modifiers.new('Weighted surface normals','WEIGHTED_NORMAL');return o
def cub(n,loc,dim,m,g='watch',a=0,fil=.02):
 b.ops.mesh.primitive_cube_add(size=1,location=loc);o=b.context.object;o.name=n;o.dimensions=dim;b.ops.object.transform_apply(location=False,rotation=False,scale=True);o.rotation_euler.z=a
 if fil and not n.startswith(("Saddle","Applied","Cut cog","Wheel spoke")):bevel(o,fil)
 return tag(o,m,g)
def cyl(n,x,y,z,r,d,m,g='watch',fil=.012,v=32):
 b.ops.mesh.primitive_cylinder_add(vertices=v,radius=r,depth=d,location=(x,y,z));o=b.context.object;o.name=n
 if fil and not n.startswith(("Saddle","Applied","Cut cog","Wheel spoke")):bevel(o,fil)
 return tag(o,m,g)
def ring(n,r,w,z,m):
 b.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=w,major_segments=48,minor_segments=5,location=(0,0,z));o=tag(b.context.object,m,'watch');o.name=n
 for p in o.data.polygons:p.use_smooth=True
 return o
cub('Calfskin upper',(0,1.73,.19),(.83,1.85,.18),leather,fil=.075);cub('Calfskin lower',(0,-1.75,.18),(.83,1.85,.16),leather,fil=.07)
for sign in [-1,1]:
 for a in [-1,1]:
  cub('Machined lug',(a*.36,sign*.89,.25),(.21,.49,.24),steel,a=a*sign*math.radians(6),fil=.058)
  for j in range(8):
   cub('Saddle stitch',(a*.345,sign*(1.04+j*.077),.28),(.013,.040,.014),stitch,a=a*sign*.24,fil=.004)
cyl('Case',0,0,.32,1,.305,steel);cyl('Polished upper section',0,0,.459,.980,.105,pol);cyl('Dial carrier',0,0,.516,.931,.024,black);cyl('Radial green dial',0,0,.532,.900,.019,dark)
ring('Machined narrow bezel',.935,.032,.538,pol);ring('Outer bevel',.993,.018,.387,pol)
c=cyl('Crown',1.039,0,.331,.133,.183,steel,v=32);c.rotation_euler.y=math.pi/2
for i in range(0):
 a=2*math.pi*i/144;r=.65
 cub('Radial engraving',(r*math.cos(a),r*math.sin(a),.544),(.45,.002,.0015),black,a=a,fil=0)
for i in range(60):
 a=2*math.pi*i/60;r=.830 if i%5==0 else .86
 cub('Applied minute indices',(r*math.cos(a),r*math.sin(a),.56),(.077 if i%5==0 else .024,.023 if i%5==0 else .009,.025 if i%5==0 else .010),brass,a=a,fil=.005)
cyl('Small-seconds inset',0,-.49,.551,.199,.018,black);cyl('Small-seconds face',0,-.49,.563,.188,.012,dark)
for i in range(20):
 a=2*math.pi*i/20
 cub('Seconds ticks',(.163*math.cos(a),-.49+.163*math.sin(a),.575),(.017,.006,.006),brass,a=a,fil=0)
def hand(n,a,length,w,z,y=0):
 pts=[(-.105,-w*.4),(.04,-w),(.33,-w*.7),(length,0),(.33,w*.7),(.04,w),(-.105,w*.4)]
 verts=[(x*math.cos(a)-v*math.sin(a),y+x*math.sin(a)+v*math.cos(a),z+k*.017) for k in range(2) for x,v in pts]
 N=len(pts);faces=[list(range(N-1,-1,-1)),list(range(N,N*2))]+[[i,(i+1)%N,(i+1)%N+N,i+N] for i in range(N)]
 mesh=b.data.meshes.new(n);mesh.from_pydata(verts,[],faces);o=b.data.objects.new(n,mesh);sc.collection.objects.link(o);bevel(o,.004);tag(o,brass,'watch')
hand('Hour hand',math.radians(145),.55,.052,.603);hand('Minute hand',math.radians(38),.72,.037,.635);hand('Seconds',math.radians(40),.13,.012,.592,-.49)
cyl('Hand pin',0,0,.675,.049,.034,pol)
cub('Stone slab',(0,0,-.14),(5.8,6,.42),stone,'slab',a=.17,fil=.04);cub('Backdrop',(0,0,-.43),(200,200,.1),black,'backdrop',fil=0)
cub('Limestone plane',(0,0,.01),(200,200,.14),chalk,'paper',fil=0)
for z,r,m in [(.1,1,steel),(.23,.951,pol),(.25,.86,steel)]:
 cyl('Movement base',0,0,z,r,.17,m,'movement')
for x,y,r in [(-.29,.38,.281),(.42,.04,.22),(-.24,-.29,.284),(.35,-.39,.19)]:
 cyl('Wheel',x,y,.39,r,.08,brass,'movement');cyl('Inset wheel',x,y,.435,r*.78,.018,black,'movement');cyl('Jewel',x,y,.45,.06,.035,ruby,'movement')
 for j in range(16):
  a=j*math.tau/16
  cub('Cut cog tooth',(x+r*math.cos(a),y+r*math.sin(a),.399),(.067,.044,.07),brass,'movement',a,.006)
 for i in range(5):
  a=i*math.tau/5
  cub('Wheel spoke',(x+r*.4*math.cos(a),y+r*.4*math.sin(a),.452),(r*.72,.047,.04),brass,'movement',a,.006)
for sign in [-1,1]:cub('Watchmaker tweezers',(1+sign*.08,.8,.52),(2.02,.08,.07),pol,'movement',a=.60+sign*.12,fil=.025)

def layer(o,kind):
 if kind=='movement':
  return 'MovementBridge' if o.name.startswith('Movement base') else 'MovementTrain'
 if o.name.startswith(('Calfskin','Saddle')):
  return 'Strap'
 if o.name.startswith(('Dial carrier','Radial','Small-seconds','Applied','Seconds','Hour hand','Minute hand','Hand pin')):
  return 'Dial'
 return 'Case'
def export(group,filename):
 b.ops.object.select_all(action='DESELECT')
 items=groups[group][:]
 if group=='movement':items=[o for o in items if not o.name.startswith('Watchmaker')]
 sets={}
 for o in items:
  owner=layer(o,group)
  sets.setdefault((owner,o.data.materials[0].name),[]).append(o)
 roots={}; result=[]
 for (owner,material), objects in sets.items():
  if owner not in roots:
   root=b.data.objects.new(owner,None)
   sc.collection.objects.link(root); roots[owner]=root
  b.ops.object.select_all(action='DESELECT')
  for o in objects:o.select_set(True)
  b.context.view_layer.objects.active=objects[0]
  b.ops.object.convert(target='MESH')
  b.ops.object.join()
  ob=b.context.object; ob.name=owner+'_'+material.replace(' ','_'); ob.parent=roots[owner]; result.append(ob)
 b.ops.object.select_all(action='DESELECT')
 for o in [*result,*roots.values()]:o.select_set(True)
 b.ops.export_scene.gltf(filepath='/tmp/kubo-polish/assets/'+filename,export_format='GLB',use_selection=True,export_yup=False,export_materials='EXPORT')
export('watch','aurea-meridian.glb')
export('movement','aurea-movement.glb')
