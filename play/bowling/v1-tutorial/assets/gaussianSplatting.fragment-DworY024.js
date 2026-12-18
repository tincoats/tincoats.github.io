import{t as e}from"./shaderStore-D-XQlhUT.js";import{t}from"./logDepthFragment-CxtJswLx.js";import{t as n}from"./fogFragment-C9E3EVJj.js";import{t as r}from"./gaussianSplattingFragmentDeclaration-C-FAEfrX.js";import{t as i}from"./clipPlaneFragmentDeclaration-DYuu9Qqk.js";import{t as a}from"./clipPlaneFragment-F6cElb9_2.js";import{t as o}from"./logDepthDeclaration-DYYUVTrx.js";import{t as s}from"./fogFragmentDeclaration-CWCikRBp.js";var c=`gaussianSplattingPixelShader`,l=`#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
varying vColor: vec4f;varying vPosition: vec2f;
#define CUSTOM_FRAGMENT_DEFINITIONS
#include<gaussianSplattingFragmentDeclaration>
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var finalColor: vec4f=gaussianColor(input.vColor,input.vPosition);
#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR
fragmentOutputs.color=finalColor;
#define CUSTOM_FRAGMENT_MAIN_END
}
`;e.ShadersStoreWGSL[c]||(e.ShadersStoreWGSL[c]=l);var u=[i,o,s,t,n,r,a];for(let t of u)e.IncludesShadersStoreWGSL[t.name]||(e.IncludesShadersStoreWGSL[t.name]=t.shader);var d={name:c,shader:l};export{d as gaussianSplattingPixelShaderWGSL};