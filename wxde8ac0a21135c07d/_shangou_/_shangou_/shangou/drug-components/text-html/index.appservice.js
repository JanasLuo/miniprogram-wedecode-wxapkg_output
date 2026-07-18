$gwx56_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_73 || [];
function gz$gwx56_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_73=true;
var x=['./shangou/drug-components/text-html/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_73_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/drug-components/text-html/index.wxml'] = [$gwx56_XC_73, './shangou/drug-components/text-html/index.wxml'];else __wxAppCode__['shangou/drug-components/text-html/index.wxml'] = $gwx56_XC_73( './shangou/drug-components/text-html/index.wxml' );
	;__wxRoute = "shangou/drug-components/text-html/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/drug-components/text-html/index.js";define("shangou/drug-components/text-html/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),n=(e(require("../../app.js")),require("../../adapter/index.js").wxAPI.navigateTo),r={"<B>":"blod","<h5>":"link"},a=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t="",n=e.replace(/(<link>)(.*?)(<\/link>)/g,(function(e,n,r){return t=r,""}));return{link:t,text:n}};Component({externalClasses:["parent-blod","parent-link","parent-normal"],properties:{text:{type:String,value:"",observer:function(e){var n=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=/(<B>|<h5>)(.*?)(<\/B>|<\/h5>)/g,i=[],l=0,o=0;return e.replace(n,(function(n,p,u,s,h){o=h;var g=e.substring(l,o),d={type:r[p],text:u};u.match(/(<link>)(.*?)(<\/link>)/g)&&(d=t(t({},d),a(u))),i.push({type:"normal",text:g},d),l=h+p.length+u.length+s.length})),l!==e.length&&i.push({type:"normal",text:e.substring(l,e.length)}),i}(e);this.setData({formatHtml:n})}}},data:{formatHtml:[]},methods:{openLink:function(e){var t=e.target.dataset.link,r=void 0===t?"":t;r&&n({url:"/pages/web-view/web-view?type=DIRECT&webviewUrl=".concat(encodeURIComponent(r)),notNeedAdapter:!1})}}});
},{isPage:false,isComponent:true,currentFile:'shangou/drug-components/text-html/index.js'});require("shangou/drug-components/text-html/index.js");