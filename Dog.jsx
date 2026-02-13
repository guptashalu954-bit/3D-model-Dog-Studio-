import { useGSAP } from '@gsap/react'
import { OrbitControls, useGLTF, useTexture ,useAnimations} from '@react-three/drei'
import { Canvas, useThree } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React, { useEffect, useRef } from 'react'
import { Camera, Scene } from 'three'
import * as THREE from "three"

const Dog = () => {
    gsap.registerPlugin(useGSAP())
    gsap.registerPlugin(ScrollTrigger)
    const model = useGLTF("/models/dog.drc.glb")
    useThree(({ camera, scene, gl }) => {
        camera.position.z = 0.55
        gl.toneMapping=THREE.ReinhardToneMapping
        gl.outputColorSpace=THREE.SRGBColorSpace})
const {actions}=useAnimations(model.animations,model.scene)
useEffect(()=>{
    actions["Take 001"].play()
},[actions])
const texture =useTexture({
    normalMap:"../../public/models/dog_normals.jpg",
   
    branchMap:"../../public/models/branches_diffuse.jpeg",
    branchMapNormal:"../../public/models/branches_diffuse.jpeg"
},(texture)=>{
    
})
const [mat1,
        mat2,
        mat3,
        mat4,
        mat5,
        mat6,
        mat7,
        mat8,
        mat9,
        mat10,
        mat11,
        mat12,
        mat13,
        mat14,
        mat15,
        mat16,
        mat17,
        mat18,
        mat19,mat20,
]=(useTexture(["../../public/metcaps/mat-1.png", "../../public/metcaps/mat-2.png","../../public/metcaps/mat-3.png","../../public/metcaps/mat-4.png","../../public/metcaps/mat-5.png",
    "../../public/metcaps/mat-6.png",
    "../../public/metcaps/mat-7.png",
    "../../public/metcaps/mat-8.png",
    "../../public/metcaps/mat-9.png",
    "../../public/metcaps/mat-10.png",
    "../../public/metcaps/mat-11.png",
    "../../public/metcaps/mat-12.png",
    "../../public/metcaps/mat-13.png",
    "../../public/metcaps/mat-14.png",
    "../../public/metcaps/mat-15.png",
    "../../public/metcaps/mat-16.png",
    "../../public/metcaps/mat-17.png",
    "../../public/metcaps/mat-18.png",
"../../public/metcaps/mat-19.png",
"../../public/metcaps/mat-20.png",
])).map(texture=>{
    texture.colorSpace=THREE.SRGBColorSpace
    return texture
})
const material =useRef({
    uMatcap1:{value:mat19},
    uMatcap2: {value:mat2},
    uProgress:{value:1.0}
})
texture.normalMap.flipY=false
mat2.colorSpace=THREE.SRGBColorSpace
const dogMaterial=new THREE.MeshMatcapMaterial({
            normalMap:texture.normalMap,
            matcap:mat2
        })
const branchMaterial=new THREE.MeshMatcapMaterial({
    normalMap:texture.branchMapNormal,
    matcap:texture.branchMap
})
model.scene.traverse((child)=>{
    if(child.name.includes("DOG")){
        child.material=dogMaterial
    }else{
        child.material=branchMaterial
    }
})
function onBeforeCompile(shader) {
        shader.uniforms.uMatcapTexture1 = material.current.uMatcap1
        shader.uniforms.uMatcapTexture2 = material.current.uMatcap2
        shader.uniforms.uProgress = material.current.uProgress

        // Store reference to shader uniforms for GSAP animation

        shader.fragmentShader = shader.fragmentShader.replace(
            "void main() {",
            `
        uniform sampler2D uMatcapTexture1;
        uniform sampler2D uMatcapTexture2;
        uniform float uProgress;

        void main() {
        `
        )

        shader.fragmentShader = shader.fragmentShader.replace(
            "vec4 matcapColor = texture2D( matcap, uv );",
            `
          vec4 matcapColor1 = texture2D( uMatcapTexture1, uv );
          vec4 matcapColor2 = texture2D( uMatcapTexture2, uv );
          float transitionFactor  = 0.2;
          
          float progress = smoothstep(uProgress - transitionFactor,uProgress, (vViewPosition.x+vViewPosition.y)*0.5 + 0.5);

          vec4 matcapColor = mix(matcapColor2, matcapColor1, progress );
        `
        )
    }

dogMaterial.onBeforeCompile=onBeforeCompile
branchMaterial.onBeforeCompile=onBeforeCompile
const dogModel=useRef(model)
useGSAP(()=>{
    const tl=gsap.timeline({
        scrollTrigger:{
            trigger:"#section1",
            endTrigger:".section4",
            start:"top top",
            end:"bottom bottom",
            scrub:true
        }
    })
    tl.
    to(dogModel.current.scene.position,{
        z:"-=0.75",
        y:"+=0.1",
    })
    .to(dogModel.current.scene.rotation,{
       x:`+=${Math.PI/15}`,
       
    })
      .to(dogModel.current.scene.rotation,{
        
       y:`-=${Math.PI}`
       
    },"third")
      .to(dogModel.current.scene.position,{
       x:"-=0.5",
        z:"+=0.65",
        y:"-=0.05"
    },"third")
},[])
useEffect(()=>{

    document.querySelector(`.title[img-title="tommorowland"]`).addEventListener("mouseenter",()=>{
        material.current.uMatcap1.value=mat19
        gsap.to(material.current.uProgress,{
            value:0.0,
            duration:0.6,
            onComplete:()=>{
                material.current.uMatcap2.value=material.current.uMatcap1.value
                material.current.uProgress.value=1.0
            }
        })
    })
        document.querySelector(`.title[img-title="navy-pier"]`).addEventListener("mouseenter",()=>{
        material.current.uMatcap1.value=mat8
        gsap.to(material.current.uProgress,{
            value:0.0,
            duration:0.6,
            onComplete:()=>{
                material.current.uMatcap2.value=material.current.uMatcap1.value
                material.current.uProgress.value=1.0
            }
        })
    })
            document.querySelector(`.title[img-title="msi-chicago"]`).addEventListener("mouseenter",()=>{
        material.current.uMatcap1.value=mat9
        gsap.to(material.current.uProgress,{
            value:0.0,
            duration:0.6,
            onComplete:()=>{
                material.current.uMatcap2.value=material.current.uMatcap1.value
                material.current.uProgress.value=1.0
            }
        })
    })      
      document.querySelector(`.title[img-title="phone"]`).addEventListener("mouseenter",()=>{
        material.current.uMatcap1.value=mat12
        gsap.to(material.current.uProgress,{
            value:0.0,
            duration:0.6,
            onComplete:()=>{
                material.current.uMatcap2.value=material.current.uMatcap1.value
                material.current.uProgress.value=1.0
            }
        })
    })     
       document.querySelector(`.title[img-title="kikk"]`).addEventListener("mouseenter",()=>{
        material.current.uMatcap1.value=mat10
        gsap.to(material.current.uProgress,{
            value:0.0,
            duration:0.6,
            onComplete:()=>{
                material.current.uMatcap2.value=material.current.uMatcap1.value
                material.current.uProgress.value=1.0
            }
        })
    }) 
           document.querySelector(`.title[img-title="kennedy"]`).addEventListener("mouseenter",()=>{
        material.current.uMatcap1.value=mat8
        gsap.to(material.current.uProgress,{
            value:0.0,
            duration:0.6,
            onComplete:()=>{
                material.current.uMatcap2.value=material.current.uMatcap1.value
                material.current.uProgress.value=1.0
            }
        })
    })       
     document.querySelector(`.title[img-title="opera"]`).addEventListener("mouseenter",()=>{
        material.current.uMatcap1.value=mat13
        gsap.to(material.current.uProgress,{
            value:0.0,
            duration:0.6,
            onComplete:()=>{
                material.current.uMatcap2.value=material.current.uMatcap1.value
                material.current.uProgress.value=1.0
            }
        })
    })
     document.querySelector(`.title`).addEventListener("mouseleave",()=>{
        material.current.uMatcap1.value=mat2
        gsap.to(material.current.uProgress,{
            value:0.0,
            duration:0.6,
            onComplete:()=>{
                material.current.uMatcap2.value=material.current.uMatcap1.value
                material.current.uProgress.value=1.0
            }
        })
    })
})
    return (
        <>

            <primitive object={model.scene} position={[0.2, -0.59, 0.049]} rotation={[0, Math.PI /3.9, 0]} />
            <directionalLight intensity={10} position={[0, 5, 5]} color={0xffffff} />

        </>
    )
}

export default Dog