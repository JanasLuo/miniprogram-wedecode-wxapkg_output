$gwx35_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_24 || [];
function gz$gwx35_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'float-container'])
Z([[7],[3,'style']])
Z([3,'https://p1.meituan.net/travelcube/ca93d80674873207ec5bd447e8461b33632411.png@750w_80q'])
Z([3,'clickClose'])
Z([3,'float-close'])
Z([3,'https://p0.meituan.net/ingee/ce2e2d92dc73fc73d70ba4002fec2bc01865.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_24=true;
var x=['./hotel/components/focus-wx/type-float/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_24_1()
var eHG=_v()
_(r,eHG)
if(_oz(z,0,e,s,gg)){eHG.wxVkey=1
var bIG=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oJG=_n('image')
_rz(z,oJG,'src',3,e,s,gg)
_(bIG,oJG)
var xKG=_mz(z,'image',['bindtap',4,'class',1,'src',2],[],e,s,gg)
_(bIG,xKG)
_(eHG,bIG)
}
eHG.wxXCkey=1
eHG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/components/focus-wx/type-float/index.wxml'] = [$gwx35_XC_24, './hotel/components/focus-wx/type-float/index.wxml'];else __wxAppCode__['hotel/components/focus-wx/type-float/index.wxml'] = $gwx35_XC_24( './hotel/components/focus-wx/type-float/index.wxml' );
	;__wxRoute = "hotel/components/focus-wx/type-float/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/components/focus-wx/type-float/index.js";define("hotel/components/focus-wx/type-float/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js");Component({properties:{title:{type:String,value:"关注“美团”微信公众号"},desc:{type:String,value:"订单通知、活动优惠不错过"}},data:{visible:!1,style:""},lifetimes:{ready:function(){var e=t.Nifty.Core.cache().getStorageSync("hotel_focus");(new Date).getTime()-e-2592e5<0||this.init()}},methods:{init:function(){var e,i=this,n=(null===(e=t.Nifty.Core.env.getDiviceInfo())||void 0===e?void 0:e.isIphoneX)?60:0;n+=134,this.triggerEvent("moduleMV"),this.setData({style:"bottom: "+n+"rpx"}),this.setData({visible:!0}),setTimeout((function(){i.setData({visible:!1})}),5e3)},clickClose:function(){t.Nifty.Core.lx.click("b_hotel_dbrdvsgu_mc",{}),this.setData({visible:!1}),t.Nifty.Core.cache().setStorageSync("hotel_focus",(new Date).getTime())},clickContactWx:function(){this.triggerEvent("clickContactWx")}}});
},{isPage:false,isComponent:true,currentFile:'hotel/components/focus-wx/type-float/index.js'});require("hotel/components/focus-wx/type-float/index.js");