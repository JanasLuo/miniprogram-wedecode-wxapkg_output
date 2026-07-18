$gwx54_XC_132=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_132 || [];
function gz$gwx54_XC_132_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_132_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_132_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_132_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onEndReached'])
Z([3,'onScroll'])
Z([[7],[3,'className']])
Z([[7],[3,'endReachedThreshold']])
Z([[7],[3,'horizontal']])
Z([[7],[3,'scrollAnimationDuration']])
Z([[7],[3,'scrollX']])
Z([[7],[3,'scrollY']])
Z([[7],[3,'scrollWithAnimation']])
Z([[7],[3,'showsHorizontalScrollIndicator']])
Z([[7],[3,'showsVerticalScrollIndicator']])
Z([[7],[3,'styleSheet']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_132_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_132_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_132=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_132=true;
var x=['./food2/pages/npm/_hfe/max-recyclerview_4.1.0/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_132_1()
var c5FB=_mz(z,'rax-scrollview',['bindonEndReached',0,'bindonScroll',1,'className',1,'endReachedThreshold',2,'horizontal',3,'scrollAnimationDuration',4,'scrollLeft',5,'scrollTop',6,'scrollWithAnimation',7,'showsHorizontalScrollIndicator',8,'showsVerticalScrollIndicator',9,'styleSheet',10],[],e,s,gg)
var o6FB=_n('slot')
_(c5FB,o6FB)
_(r,c5FB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_132";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_132();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food2/pages/npm/_hfe/max-recyclerview_4.1.0/lib/miniapp-wechat/index.wxml'] = [$gwx54_XC_132, './food2/pages/npm/_hfe/max-recyclerview_4.1.0/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['food2/pages/npm/_hfe/max-recyclerview_4.1.0/lib/miniapp-wechat/index.wxml'] = $gwx54_XC_132( './food2/pages/npm/_hfe/max-recyclerview_4.1.0/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "food2/pages/npm/_hfe/max-recyclerview_4.1.0/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="food2/pages/npm/_hfe/max-recyclerview_4.1.0/lib/miniapp-wechat/index.js";define("food2/pages/npm/_hfe/max-recyclerview_4.1.0/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../_babel/runtime_7.19.0/helpers/interopRequireDefault.js"),o=require("../../../../_hfe/max-universal-component-adapter_0.0.9/lib/index.js"),t=e(require("./fmtEvent"));Component({data:{scrollY:0,scrollX:0,scrollWithAnimation:!0,scrollAnimationDuration:400},properties:{className:{type:String,value:""},styleSheet:{type:String,value:""},endReachedThreshold:{type:Number,value:500},horizontal:{type:Boolean,value:!1},showsHorizontalScrollIndicator:{type:Boolean,value:!0},showsVerticalScrollIndicator:{type:Boolean,value:!0}},options:{styleIsolation:"apply-shared"},methods:{scrollTo:function(e){var o=e||{},t=o.x,l=void 0===t?0:t,r=o.y,i=void 0===r?0:r,n=o.animated,a=void 0===n||n,s=o.duration,c=void 0===s?400:s;this.setData({scrollY:i,scrollX:l,scrollWithAnimation:a,scrollAnimationDuration:c})},onEndReached:function(e){var o=(0,t.default)(this.properties,e);this.triggerEvent("onEndReached",o.detail)},onScroll:function(e){var l=(0,t.default)(this.properties,e),r=(0,o.unifyEvent)(l,"onScroll");this.triggerEvent("onScroll",r.detail)}}});
},{isPage:false,isComponent:true,currentFile:'food2/pages/npm/_hfe/max-recyclerview_4.1.0/lib/miniapp-wechat/index.js'});require("food2/pages/npm/_hfe/max-recyclerview_4.1.0/lib/miniapp-wechat/index.js");