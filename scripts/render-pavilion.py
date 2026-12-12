"""Original Kubo path-traced pavilion. Run with Blender 4.x --background --python."""
import math, os, sys
import bpy
from mathutils import Vector

bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.engine='CYCLES'
scene.cycles.samples=28
scene.cycles.use_denoising=False
scene.render.threads_mode='FIXED'
scene.render.threads=5
scene.world=bpy.data.worlds.new('Grafite')
scene.world.use_nodes=True
scene.world.node_tree.nodes.get('Background').inputs[0].default_value=(.035,.055,.048,1)
scene.world.node_tree.nodes.get('Background').inputs[1].default_value=.28
scene.view_settings.view_transform='AgX'

def mat(name, color, metal=0, rough=.45, emission=0):
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*color,1)
    p.inputs['Metallic'].default_value=metal
    p.inputs['Roughness'].default_value=rough
    if emission:
        p.inputs['Emission Color'].default_value=(*color,1)
        p.inputs['Emission Strength'].default_value=emission
    return m
metal=mat('Alumínio escovado',(.29,.36,.34),.85,.28)
dark=mat('Anodizado verde',(.045,.094,.062),.78,.29)
stone=mat('Basalto selado',(.041,.052,.045),.17,.23)
wall=mat('Concreto grafite',(.05,.067,.058),.08,.73)
light=mat('Linha fosca de luz',(.57,.92,.61),.1,.29,4.4)
opal=mat('Vidro leitoso',(.66,.78,.61),.18,.3,.14)
noise=metal.node_tree.nodes.new('ShaderNodeTexNoise')
noise.inputs['Scale'].default_value=197
noise.inputs['Detail'].default_value=2.1
bump=metal.node_tree.nodes.new('ShaderNodeBump')
bump.inputs['Strength'].default_value=.16
bump.inputs['Distance'].default_value=.009
metal.node_tree.links.new(noise.outputs['Fac'],bump.inputs['Height'])
metal.node_tree.links.new(bump.outputs['Normal'],metal.node_tree.nodes.get('Principled BSDF').inputs['Normal'])

def block(name, xyz, dims, material, edge=.035):
    bpy.ops.mesh.primitive_cube_add(size=1,location=xyz)
    o=bpy.context.object
    o.name=name
    o.dimensions=dims
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    o.data.materials.append(material)
    if edge:
        b=o.modifiers.new('Machined radius','BEVEL');b.width=edge;b.segments=3
        o.modifiers.new('Surface normals','WEIGHTED_NORMAL')
    return o
def beam(a,b,width,depth,material):
    a,b=Vector(a),Vector(b)
    o=block('Estrutura', (a+b)/2,(width,depth,(b-a).length),material,.024)
    o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler()
    return o
def area(name,xyz,target,w,power,color,shape='DISK'):
    l=bpy.data.lights.new(name,'AREA');l.shape=shape;l.size=w;l.energy=power;l.color=color
    o=bpy.data.objects.new(name,l);scene.collection.objects.link(o);o.location=xyz
    o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()

block('Piso', (0,8,-.18),(33,55,.33),stone)
block('Fundo', (0,25,4),(27,.3,8),wall)
block('Parede leste', (7,7,2.6),(.28,37,5.2),wall)
for n in range(9):
    y=-1+n*2.55
    for x in (-5.1,5.1):
        beam((x,y,0),(x*.89,y,4.5),.37,.55,metal if n%2==0 else dark)
        block('Plinto',(x,y,.075),(.74,.7,.15),dark)
        for side in (-1,1):
            beam((x+side*.47,y-.18,.52),(x*.89-side*.52,y-.18,4.3),.105,.13,dark)
    beam((-4.56,y,4.47),(0,y+.16,5.27),.32,.53,metal)
    beam((0,y+.16,5.27),(4.56,y,4.47),.32,.53,metal)
    beam((-4.65,y-.22,4.13),(4.65,y-.22,4.13),.12,.21,dark)
    if n in (1,3,5,7):
        beam((-4.22,y-.22,4.042),(4.22,y-.22,4.042),.048,.062,light)
    for x in (-3.95,3.95):
        block('Canal de luz',(x,y+1.12,.008),(.075,1.82,.026),light,.008)
    if n>=3:
        block('Parede perfurada',(6.72,y,2.25),(.09,1.87,4.5),dark)
for i in range(32):
    x=(i-15.5)*.33
    block('Membrana do pavilhão',(x,22.9,2.6),(.118,.095,5.15),opal,.015)
block('Banco monolítico', (2.9,8,.34),(1.1,3.5,.68),dark,.09)
area('Rim quente',(-5,10,6),(0,2,1.7),6.8,2740,(.95,.82,.63))
area('Difusor verde',(3.5,16,5),(0,7,1.6),5.7,3900,(.52,.81,.59))
area('Luz de câmera',(-3.8,-5.5,4),(0,8,1.8),6.5,1800,(.66,.79,1))
area('Porta',(0,21,3),(0,5,1.8),4.8,1220,(.76,1,.83))
camera_data=bpy.data.cameras.new('Lente 27 mm')
camera=bpy.data.objects.new('Câmera',camera_data)
scene.collection.objects.link(camera)
camera.location=(-2.4,-7.7,1.52)
camera.rotation_euler=(Vector((.35,15,2.65))-camera.location).to_track_quat('-Z','Y').to_euler()
camera_data.lens=27
scene.camera=camera
dst=sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else '/tmp/kubo-pavilion.png'
scene.render.resolution_x=int(os.getenv('KUBO_RENDER_WIDTH','1600'))
scene.render.resolution_y=round(scene.render.resolution_x*9/16)
scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG'
scene.render.filepath=dst
bpy.ops.render.render(write_still=True)
