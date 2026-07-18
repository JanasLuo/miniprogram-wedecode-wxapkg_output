$gwx35_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_53 || [];
function gz$gwx35_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'number'])
Z([[2,'==='],[[6],[[7],[3,'params']],[3,'couponNumType']],[1,'1']])
Z([[2,'==='],[[6],[[7],[3,'params']],[3,'couponNumType']],[1,'2']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_53=true;
var x=['./hotel/components/touch-matrix/templates/tp10/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_53_1()
var lMT=_v()
_(r,lMT)
if(_oz(z,0,e,s,gg)){lMT.wxVkey=1
var aNT=_n('view')
_rz(z,aNT,'class',1,e,s,gg)
var tOT=_v()
_(aNT,tOT)
if(_oz(z,2,e,s,gg)){tOT.wxVkey=1
}
var ePT=_v()
_(aNT,ePT)
if(_oz(z,3,e,s,gg)){ePT.wxVkey=1
}
tOT.wxXCkey=1
ePT.wxXCkey=1
_(lMT,aNT)
}
lMT.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/components/touch-matrix/templates/tp10/index.wxml'] = [$gwx35_XC_53, './hotel/components/touch-matrix/templates/tp10/index.wxml'];else __wxAppCode__['hotel/components/touch-matrix/templates/tp10/index.wxml'] = $gwx35_XC_53( './hotel/components/touch-matrix/templates/tp10/index.wxml' );
	;__wxRoute = "hotel/components/touch-matrix/templates/tp10/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/components/touch-matrix/templates/tp10/index.js";define("hotel/components/touch-matrix/templates/tp10/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js"),i=require("../../../../utils/coutDown"),e=0;Component({properties:{params:{type:Object,value:{}}},data:{d:"",h:"",m:"",s:"",show:!1,countShow:!0},lifetimes:{ready:function(){var t=this.data.params,i=t.touch_mode,e=t.couponTitle1,o=t.couponTitle2,n=t.couponTitle3,a=t.couponNumType,s=t.couponNum,r=t.couponDesc;8===i&&e&&o&&n&&a&&s&&r?(this.setData({show:!0}),this.triggerEvent("displayed")):this.triggerEvent("displayFailed");try{this.init(this.data.params.couponEndTime)}catch(t){}},detached:function(){clearTimeout(e)}},methods:{openUrl:function(){var i,e,o=null===(i=this.data.params)||void 0===i?void 0:i.jumpUrl,n=null===(e=this.data.params)||void 0===e?void 0:e.pushType;o&&"1"===n?t.Nifty.Core.navigate.navigateTo("/pages/h5/index?q="+encodeURIComponent(o)):"2"===n&&this.triggerEvent("close"),this.triggerEvent("onClick",{button_name:1})},init:function(t){var o=this;if(t){var n=(0,i.countDown)(t,0),a=n.h,s=n.m,r=n.s;Number(a)<0?this.setData({countShow:!1}):(this.setData({h:a,m:s,s:r}),e=setTimeout((function(){o.init(t)}),1e3))}}}});
},{isPage:false,isComponent:true,currentFile:'hotel/components/touch-matrix/templates/tp10/index.js'});require("hotel/components/touch-matrix/templates/tp10/index.js");