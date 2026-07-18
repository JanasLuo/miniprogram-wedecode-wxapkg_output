$gwx46_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_6 || [];
function gz$gwx46_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'openCall'])
Z([3,'customer-service'])
Z([3,'hover'])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_6=true;
var x=['./pepper/components/callPhone/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_6_1()
var e8B=_mz(z,'view',['catchtap',0,'class',1,'hoverClass',1],[],e,s,gg)
var b9B=_n('slot')
_(e8B,b9B)
_(r,e8B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/components/callPhone/index.wxml'] = [$gwx46_XC_6, './pepper/components/callPhone/index.wxml'];else __wxAppCode__['pepper/components/callPhone/index.wxml'] = $gwx46_XC_6( './pepper/components/callPhone/index.wxml' );
	;__wxRoute = "pepper/components/callPhone/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/components/callPhone/index.js";define("pepper/components/callPhone/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../utils/utils"),i=require("../../utils/pepperGetApp"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0}),o=null;Component({properties:{phone:{type:String,value:""},title:{type:String,value:"温馨提示"},text:{type:String,value:""},isCustomrService:{type:Boolean,value:!0},orderid:{type:String,value:void 0},kfId:{type:String,value:void 0},productid:{type:String,value:void 0}},attached:function(){o=null!=o?o:(0,i.getPepperApp)();var e=this.properties,t=e.isCustomrService;e.text||this.setData({text:"确定拨打".concat(t?"客服":"商家","电话：")})},pageLifetimes:{show:function(){this.isGoSmartServicePage&&(this.isGoSmartServicePage=!1,this.triggerEvent("onSmartServicePageHide"))}},methods:{isGoSmartServicePage:!1,openCall:function(){var i=this;return t(e().mark((function t(){var a,s,l,u,p,c,v,d,h,m,g,f,S,P;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(null===(a=null==o?void 0:o.globalData)||void 0===a?void 0:a.userInfo){e.next=3;break}return e.next=3,o.login();case 3:l=i.properties,u=l.phone,p=l.title,c=l.isCustomrService,v=l.kfId,d=l.orderid,h=l.productid,m=i.properties.text,u?(g=null===(s=null==o?void 0:o.globalData)||void 0===s?void 0:s.systemInfo,f=g.platform,g.system,i.triggerEvent("onTapPhoneBtn"),m=m||"确定拨打".concat(c?"客服":"商家","电话："),S="".concat(m).concat(u,"?"),P="ios"===f,u&&(P?Promise.resolve(!0):(0,r.showModal)(S,{title:p})).then((function(e){if(e)if(P||i.triggerEvent("onPhoneConfirm"),u.includes("/")){var t=u.split("/");n.showActionSheet({itemList:t,success:function(e){i.makePhoneCall(null==t?void 0:t[null==e?void 0:e.tapIndex],P)}})}else i.makePhoneCall(u,P)})).catch((function(){}))):v?(o.openKFUI(v,h,d).then((function(){i.isGoSmartServicePage=!0})),i.triggerEvent("onTapPhoneBtn")):console.log("[require kfId : kf] ");case 6:case"end":return e.stop()}}),t)})))()},makePhoneCall:function(e,t){var r=this;n.makePhoneCall({phoneNumber:String(e),success:function(){t&&r.triggerEvent("onPhoneConfirm")}})}}});
},{isPage:false,isComponent:true,currentFile:'pepper/components/callPhone/index.js'});require("pepper/components/callPhone/index.js");