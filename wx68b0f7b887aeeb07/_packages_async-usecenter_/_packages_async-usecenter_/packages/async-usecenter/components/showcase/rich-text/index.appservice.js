$gwx60_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_12 || [];
function gz$gwx60_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_12=true;
var x=['./packages/async-usecenter/components/showcase/rich-text/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_12";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/rich-text/index.wxml'] = [$gwx60_XC_12, './packages/async-usecenter/components/showcase/rich-text/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/rich-text/index.wxml'] = $gwx60_XC_12( './packages/async-usecenter/components/showcase/rich-text/index.wxml' );
	;__wxRoute = "packages/async-usecenter/components/showcase/rich-text/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/components/showcase/rich-text/index.js";define("packages/async-usecenter/components/showcase/rich-text/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("2r8U",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"2r8U":function(e,t,a){a.r(t);var s=a("Fcif"),r=a("lZq6"),n=a("AxDv"),i=a("KLQK"),c=[];function o(e,t){var a=Array.isArray(t)?t:[t||""];return a.push(e),a.join(" ")}function v(e){var t=n.a[e.tag]||e.tag;return Object(s.a)({},e,{tag:t,nodes:(e.nodes||[]).map(v)})}Component({behaviors:[r.a],properties:{componentData:{type:Object,value:{},observer(e){e&&this.htmlHandler(e.content)}}},data:{nodes:[],showCanvas:!1},methods:{htmlHandler(e){var t=[],a=e.replace(/<a class="video-link".*?\/a>/g,"").replace(/(<svg .*?\/svg>)/g,e=>"<svg src=\""+encodeURI(e)+"\"></svg>").replace(/<(canvas|audio|iframe) .*?\/\1>/g,""),r=(Object(i.a)(a,this.data.canvasId).nodes||[]).map(v).map(e=>function e(t,a){var{attr:r={},index:i}=t;if("element"===t.node){if("svg"===t.tag){var{src:c,style:v,svgItem:d}=function(e){var t="",a="";t=e.indexOf("http://www.w3.org")<0?e.replace(/<svg(.*?)>/,(e,t)=>"<svg xmlns=\"http://www.w3.org/2000/svg\" "+t+">"):e.replace(/\s+.*?http:\/\/www\.w3\.org.*?\s+/," xmlns=\"http://www.w3.org/2000/svg\" ");t=t.replace(/<svg(.*?)\s+style=('|")(.*?)\2/g,(e,t,s,r)=>(a=r,"<svg "+t+" "));var s="data:image/svg+xml;utf8,"+encodeURI(t),r={};t.replace(/<svg(.*?)\s+viewbox=('|")(.*?)\2/g,(e,t,a,n)=>{var[,,i,c]=n.split(" ");r={src:s,width:i,height:c}});var n=r.width&&"number"==typeof+r&&r.height&&"number"==typeof+r.height;return{src:n?"":s,svgItem:n?r:null,style:a}}(decodeURI(r.src));return Array.isArray(a)&&a.push(Object(s.a)({},d,{index:i})),{type:"node",name:"img",attrs:Object(s.a)({},r,{src:c,style:v})}}return{type:"node",name:t.tag,attrs:Object(s.a)({},r,{class:o(t.tag,r.class),style:(h=t.tag,g=t.styleStr||"",(n.b[h]||"")+(g||""))}),children:(t.nodes||[]).map(t=>e(t,a))}}if("text"===t.node)return{type:"text",text:t.text};var h,g;return{}}(e,t));this.setData({nodes:r,showCanvas:!!t.length},()=>{t.length&&this.drawSvgImages(t)})},drawSvgImages(e){e.reduce((e,t)=>e.then(this.svgDrawerPromise.bind(this,t)),Promise.resolve()).then(()=>{this.setSvgImages(()=>{this.setData({showCanvas:!1})})}).catch(e=>{})},svgDrawerPromise(e){var{width:t,height:a,src:s}=e;return new Promise((r,n)=>{var i=wx.createCanvasContext(this.data.canvasId,this);i.drawImage(s,0,0,t,a),i.draw(!1,()=>{wx.canvasToTempFilePath({x:0,y:0,width:t,height:a,canvasId:this.data.canvasId,success:t=>{c.push({src:t.tempFilePath,index:e.index}),r()},fail:n},this)})})},setSvgImages(e){var t=this.data.nodes;c.forEach(e=>{var{index:a,src:s}=e,r=a.split(".").reduce((e,t)=>"object"==typeof e&&Array.isArray(e.children)?e.children[t]:e[t],t);"object"==typeof r&&"object"==typeof r.attrs&&(r.attrs.src=s)}),this.setData({nodes:t},e)},canvasErrorCallback(e){}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/components/showcase/rich-text/index.js'});require("packages/async-usecenter/components/showcase/rich-text/index.js");