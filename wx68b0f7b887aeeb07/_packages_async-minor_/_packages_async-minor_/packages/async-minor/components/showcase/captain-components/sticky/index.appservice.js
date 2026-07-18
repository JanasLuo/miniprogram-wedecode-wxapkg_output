$gwx57_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_72 || [];
function gz$gwx57_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_72=true;
var x=['./packages/async-minor/components/showcase/captain-components/sticky/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_72_1()
var x3Q=_n('slot')
_(r,x3Q)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/sticky/index.wxml'] = [$gwx57_XC_72, './packages/async-minor/components/showcase/captain-components/sticky/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/sticky/index.wxml'] = $gwx57_XC_72( './packages/async-minor/components/showcase/captain-components/sticky/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/sticky/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/sticky/index.js";define("packages/async-minor/components/showcase/captain-components/sticky/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("psjG",{psjG:function(t,e){Component({externalClasses:["sticky-wrap-class"],properties:{offsetTop:{type:Number,value:0,observer:"setWrapStyle"},zIndex:{type:Number,value:1},stickyHeight:{type:Number,value:10,observer(t){this.setData({indexStyle:"height: "+t+"px"})}}},attached(){var{stickyHeight:t}=this.data;this.setData({indexStyle:"height: "+t+"px"})},detached(){this.createIntersectionObserver().disconnect()},ready(){this.observerContentScroll()},data:{indexStyle:"",wrapStyle:"",position:""},methods:{observerContentScroll(){this.createIntersectionObserver().disconnect(),this.createIntersectionObserver({thresholds:[1]}).relativeToViewport().observe(".showcase-sticky-box",t=>{var{intersectionRatio:e}=t,s=1!==e?"top":"";this.triggerEvent("scroll",{isFixed:"top"===s}),this.setPosition(s)})},setPosition(t){t!==this.data.position&&this.setData({position:t},()=>{this.setWrapStyle()})},setWrapStyle(){var{offsetTop:t,position:e,zIndex:s}=this.data,i="";switch(e){case"top":i="\n            top: "+t+"px;\n            position: fixed;\n            z-index: "+s+";\n          ";break;case"bottom":i="\n            top: auto;\n            bottom: 0;\n          ";break;default:i="";}i!==this.data.wrapStyle&&this.setData({wrapStyle:i})}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/sticky/index.js'});require("packages/async-minor/components/showcase/captain-components/sticky/index.js");