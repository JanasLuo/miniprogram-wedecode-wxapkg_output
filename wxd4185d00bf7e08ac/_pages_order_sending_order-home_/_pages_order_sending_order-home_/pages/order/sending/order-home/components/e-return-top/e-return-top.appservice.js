$gwx24_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_11 || [];
function gz$gwx24_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([3,'eb-container'])
Z([[6],[[7],[3,'bannerInfo']],[3,'buttonText']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'bannerInfo']],[3,'expTimestamp']]]])
Z([3,'handleOverTime'])
Z([[6],[[7],[3,'bannerInfo']],[3,'expTimestamp']])
Z([3,'e-return-banner'])
Z([[6],[[7],[3,'COUNT_DOWN_TYPE']],[3,'TYPE_DHMS']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_11=true;
var x=['./pages/order/sending/order-home/components/e-return-top/e-return-top.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_11_1()
var eXE=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,2,e,s,gg)){bYE.wxVkey=1
}
var oZE=_v()
_(eXE,oZE)
if(_oz(z,3,e,s,gg)){oZE.wxVkey=1
var x1E=_mz(z,'count-down',['bind:overtime',4,'endTime',1,'theme',2,'type',3],[],e,s,gg)
_(oZE,x1E)
}
bYE.wxXCkey=1
oZE.wxXCkey=1
oZE.wxXCkey=3
_(r,eXE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sending/order-home/components/e-return-top/e-return-top.wxml'] = [$gwx24_XC_11, './pages/order/sending/order-home/components/e-return-top/e-return-top.wxml'];else __wxAppCode__['pages/order/sending/order-home/components/e-return-top/e-return-top.wxml'] = $gwx24_XC_11( './pages/order/sending/order-home/components/e-return-top/e-return-top.wxml' );
	;__wxRoute = "pages/order/sending/order-home/components/e-return-top/e-return-top";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sending/order-home/components/e-return-top/e-return-top.js";define("pages/order/sending/order-home/components/e-return-top/e-return-top.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../../../../config/hosts.js"),i=require("../../../../../../service/api/member/member.js"),a=require("../../../../../../business/common/advertise.js"),s=require("../../../../../../constants/event-tracking/sensors-event/event-name-map.js"),o=require("../../../../../../business/common/sensors.js"),m=require("../../../../../../constants/common/index.js");Component({properties:{adObj:{type:Object,value:{}},initialOrderNo:{type:String,value:""}},data:{imageCDNPath:t.imageCDNPath,COUNT_DOWN_TYPE:m.COUNT_DOWN_TYPE,bannerInfo:{}},newAdObj:{},attached:function(){var t=this;return n(e().mark((function n(){var m,u,d,c,b,p,l,T,N,v,_,h,E,O,j,f,R;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return m=t.properties,u=m.adObj,d=m.initialOrderNo,e.next=3,(0,i.eReturnBannerInfoReq)();case 3:c=e.sent,b=u.remark,p=u.adverJumpUrl,c||(c=(0,a.getRemarkObj)(b)),T=(l=c).mainTitle,N=void 0===T?"":T,v=l.subTitle,_=void 0===v?"":v,h=l.buttonText,E=void 0===h?"":h,O=l.jumpUrl,j=void 0===O?"":O,f=l.expirationDate,R=void 0===f?"":f,t.setData({bannerInfo:{mainTitle:N,subTitle:_,buttonText:E,expTimestamp:R?new Date("".concat(R," 23:59:59")).getTime():""}}),t.newAdObj=r(r({},u),{},{adverJumpUrl:j||p}),(0,o.sensorsTrack)(s.SENSORS_EVENT_NAME.E_RETURN_BANNER_VIEW,{main_title:N,order_no:d});case 10:case"end":return e.stop()}}),n)})))()},methods:{handleClick:function(){(0,o.sensorsTrack)(s.SENSORS_EVENT_NAME.E_RETURN_BANNER_CLICK,{main_title:this.data.bannerInfo.mainTitle,order_no:this.properties.initialOrderNo}),(0,a.handleAdLink)(this.newAdObj)},handleOverTime:function(){this.setData({"bannerInfo.expTimestamp":""})}}});
},{isPage:false,isComponent:true,currentFile:'pages/order/sending/order-home/components/e-return-top/e-return-top.js'});require("pages/order/sending/order-home/components/e-return-top/e-return-top.js");