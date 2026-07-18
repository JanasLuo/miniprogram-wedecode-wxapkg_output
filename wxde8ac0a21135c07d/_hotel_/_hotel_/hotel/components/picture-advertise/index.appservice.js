$gwx35_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_40 || [];
function gz$gwx35_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'pictureAdvertData']],[3,'advertShow']])
Z([3,'stopMove'])
Z([3,'advert-wrap'])
Z([3,'advert-content'])
Z([3,'toAdvert'])
Z([3,'content-image'])
Z([[6],[[7],[3,'pictureAdvertData']],[3,'advertImage']])
Z([3,'closeAdert'])
Z([3,'close-image'])
Z([3,'https://p0.meituan.net/ingee/9023a4f277feae5991249c31f8ad5f0f1540.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_40=true;
var x=['./hotel/components/picture-advertise/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_40_1()
var lYO=_v()
_(r,lYO)
if(_oz(z,0,e,s,gg)){lYO.wxVkey=1
var aZO=_mz(z,'view',['catch:touchmove',1,'class',1],[],e,s,gg)
var t1O=_n('view')
_rz(z,t1O,'class',3,e,s,gg)
var e2O=_mz(z,'image',['bindtap',4,'class',1,'src',2],[],e,s,gg)
_(t1O,e2O)
var b3O=_mz(z,'image',['bindtap',7,'class',1,'src',2],[],e,s,gg)
_(t1O,b3O)
_(aZO,t1O)
_(lYO,aZO)
}
lYO.wxXCkey=1
lYO.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/components/picture-advertise/index.wxml'] = [$gwx35_XC_40, './hotel/components/picture-advertise/index.wxml'];else __wxAppCode__['hotel/components/picture-advertise/index.wxml'] = $gwx35_XC_40( './hotel/components/picture-advertise/index.wxml' );
	;__wxRoute = "hotel/components/picture-advertise/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/components/picture-advertise/index.js";define("hotel/components/picture-advertise/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{pictureAdvertData:{type:Object,value:{advertShow:!1,advertImage:"",navigateUrl:""}}},methods:{stopMove:function(){},toAdvert:function(){var t;this.triggerEvent("toAdvert",{url:null===(t=this.data.pictureAdvertData)||void 0===t?void 0:t.navigateUrl})},closeAdert:function(){this.triggerEvent("closeAdert")}}});
},{isPage:false,isComponent:true,currentFile:'hotel/components/picture-advertise/index.js'});require("hotel/components/picture-advertise/index.js");