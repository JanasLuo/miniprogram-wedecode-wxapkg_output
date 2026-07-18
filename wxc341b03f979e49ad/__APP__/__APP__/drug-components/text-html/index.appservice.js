$gwx_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_83 || [];
function gz$gwx_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_83=true;
var x=['./drug-components/text-html/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_83_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['drug-components/text-html/index.wxml'] = [$gwx_XC_83, './drug-components/text-html/index.wxml'];else __wxAppCode__['drug-components/text-html/index.wxml'] = $gwx_XC_83( './drug-components/text-html/index.wxml' );
	;__wxRoute = "drug-components/text-html/index";__wxRouteBegin = true;__wxAppCurrentFile__="drug-components/text-html/index.js";define("drug-components/text-html/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../adapter/index.js").wxAPI.navigateTo,n={"<B>":"blod","<h5>":"link"},r=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t="",n=e.replace(/(<link>)(.*?)(<\/link>)/g,(function(e,n,r){return t=r,""}));return{link:t,text:n}};require("../../npm/@sgfe/sg-replace-comp/index.js").component({externalClasses:["parent-blod","parent-link","parent-normal"],properties:{text:{type:String,value:"",observer:function(t){var a=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",a=/(<B>|<h5>)(.*?)(<\/B>|<\/h5>)/g,i=[],l=0,o=0;return t.replace(a,(function(a,p,s,u,g){o=g;var c=t.substring(l,o),h={type:n[p],text:s};s.match(/(<link>)(.*?)(<\/link>)/g)&&(h=e(e({},h),r(s))),i.push({type:"normal",text:c},h),l=g+p.length+s.length+u.length})),l!==t.length&&i.push({type:"normal",text:t.substring(l,t.length)}),i}(t);this.setData({formatHtml:a})}}},data:{formatHtml:[]},methods:{openLink:function(e){var n=e.target.dataset.link,r=void 0===n?"":n;r&&t({url:"/pages/web-view/web-view?type=DIRECT&webviewUrl=".concat(encodeURIComponent(r)),notNeedAdapter:!1})}}});
},{isPage:false,isComponent:true,currentFile:'drug-components/text-html/index.js'});require("drug-components/text-html/index.js");