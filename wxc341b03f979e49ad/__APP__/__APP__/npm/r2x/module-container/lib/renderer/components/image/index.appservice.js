$gwx_XC_104=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_104 || [];
function gz$gwx_XC_104_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_104_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_104_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_104_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'==='],[[7],[3,'mode']],[1,'right']],[1,'img-container-right'],[1,'img-container']])
Z([[7],[3,'childStyle']])
Z([[2,'!'],[[7],[3,'isRepeat']]])
Z([[7],[3,'isRepeat']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_104_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_104_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_104=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_104=true;
var x=['./npm/r2x/module-container/lib/renderer/components/image/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_104_1()
var oF7=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var lG7=_v()
_(oF7,lG7)
if(_oz(z,2,e,s,gg)){lG7.wxVkey=1
}
var aH7=_v()
_(oF7,aH7)
if(_oz(z,3,e,s,gg)){aH7.wxVkey=1
}
lG7.wxXCkey=1
aH7.wxXCkey=1
_(r,oF7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_104";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_104();	if (__vd_version_info__.delayedGwx) __wxAppCode__['npm/r2x/module-container/lib/renderer/components/image/index.wxml'] = [$gwx_XC_104, './npm/r2x/module-container/lib/renderer/components/image/index.wxml'];else __wxAppCode__['npm/r2x/module-container/lib/renderer/components/image/index.wxml'] = $gwx_XC_104( './npm/r2x/module-container/lib/renderer/components/image/index.wxml' );
	;__wxRoute = "npm/r2x/module-container/lib/renderer/components/image/index";__wxRouteBegin = true;__wxAppCurrentFile__="npm/r2x/module-container/lib/renderer/components/image/index.js";define("npm/r2x/module-container/lib/renderer/components/image/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../util/util.js");Component({options:{virtualHost:!0},properties:{resizeMode:{type:null,value:"contain"},src:{type:null,value:""},placeholder:{type:null,value:""},error:{type:null,value:""},loop:{type:null,value:0},childStyle:{type:null,value:""},size:{type:null,value:150},wxNotFormatUrl:{type:Boolean,value:!1}},data:{mode:"aspectFit",isLoading:!0,isRepeat:!1,webp:!1},observers:{src:function(e){this.setData({url:this.formatUrl(e)})}},lifetimes:{attached:function(){var t=this;if(this.properties.resizeMode){var r=[["cover","aspectFill"],["contain","aspectFit"],["stretch","scaleToFill"],["center","center"],["repeat",function(e){return t.setData({isRepeat:!0}),e}],["left","left"],["right","right"],["center","contain"]],i=e.mappingAttr(this.properties.resizeMode,r);this.setData({mode:i})}}},methods:{formatUrl:function(e){if(e||(e=this.properties.error),this.properties.wxNotFormatUrl||/s3plus\.meituan\.net/.test(e))return e;if((/\.png/.test(e)||/\.jpg/.test(e))&&"string"==typeof e){var t=e.split("meituan.net");if(2===t.length){var r=this.properties.size;return null!==this.properties.size&&void 0!==this.properties.size||(r=150),t[0]+"meituan.net/"+(+r).toFixed()+".1000.100"+t[1].split(".webp")[0]+".webp"}return e}return e},finishLoad:function(){this.setData({isLoading:!1})},onImageError:function(){var e=this.properties.error;this.setData({isLoading:!1,src:e})}}});
},{isPage:false,isComponent:true,currentFile:'npm/r2x/module-container/lib/renderer/components/image/index.js'});require("npm/r2x/module-container/lib/renderer/components/image/index.js");