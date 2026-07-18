$gwx_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_67 || [];
function gz$gwx_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-middle'])
Z([[7],[3,'loading']])
Z([[2,'!'],[[7],[3,'loading']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_67=true;
var x=['./pages/middlePage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_67_1()
var oPP=_n('view')
_rz(z,oPP,'class',0,e,s,gg)
var lQP=_v()
_(oPP,lQP)
if(_oz(z,1,e,s,gg)){lQP.wxVkey=1
var tSP=_n('loading')
_(lQP,tSP)
}
var aRP=_v()
_(oPP,aRP)
if(_oz(z,2,e,s,gg)){aRP.wxVkey=1
}
lQP.wxXCkey=1
lQP.wxXCkey=3
aRP.wxXCkey=1
_(r,oPP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/middlePage/index.wxml'] = [$gwx_XC_67, './pages/middlePage/index.wxml'];else __wxAppCode__['pages/middlePage/index.wxml'] = $gwx_XC_67( './pages/middlePage/index.wxml' );
	;__wxRoute = "pages/middlePage/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/middlePage/index.js";define("pages/middlePage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/asyncToGenerator"),r=e(require("../../public/loginUtil")),i=e(require("../login/util")),o=require("../../util/util"),a=require("../../util/sgm-log"),d=require("../../api/index.js").requestApi,s=require("../../util/miniReport").miniReport;Page({data:{loading:!0,urlOptions:{}},onLoad:function(e){this.setData({urlOptions:e}),(0,o.checkIsLogin)()?(s("pv",{pageId:"MInternetHospital_Diagnosed_Loadingpage",ext:{module:"互联网医院",status:"新增",view_name:"报到卡片跳转中间页",first_version:"9.2.0",lastest_version:"9.2.0",responsor:"zhouwenjun9"}}),this.init(e)):r.default.toLogin()},onShow:function(){},reloadPage:function(){this.setData({loading:!0}),this.init()},init:function(e){var i=this;return n(t().mark((function n(){var s,c,u,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=e||i.data.urlOptions,c=(0,o.getPtPin)(),u={appid:"wx405077c71110dad9",url:"esc.jd.com"},t.prev=3,t.next=6,d("isBindWechatOpenId",{appid:u.appid},"POST");case 6:if(p=t.sent,(0,a.sgmLog)(3,"小程序-扫码中间页-isBindWechatOpenId-结果",{res:p,pin:c}),"0000"!==p.code){t.next=12;break}p.data?i.isCheckIn(s):wx.login({success:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.code&&d("queryWXApplet",{appId:"wx86d0797d34f56442",code:e.code},"POST").then((function(e){if("0000"===e.code&&e.data&&"{}"!==JSON.stringify(e.data)){var t=e.data.openid,n=e.data.unionid;d("addWxBind",{appId:"wx86d0797d34f56442",unionId:n,openId:t},"POST").then((function(e){"0000"==e.code&&e.data?i.isCheckIn(s):i.oldBind(s,u)})).catch((function(e){wx.showModal({title:"3.addWxBind接口超时",content:e.echo||e.msg||e+"********"+JSON.stringify(e)})}))}else i.oldBind(s,u)}))},fail:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};(0,a.sgmLog)(3,"小程序-扫码中间页-微信登录失败-跳转",{res:e,pin:c}),i.oldBind(s,u)}}),t.next=21;break;case 12:if((0,a.sgmLog)(3,"小程序-扫码中间页-绑定失败",{res:p,pin:c}),!p.errMsg){t.next=17;break}return wx.showToast({icon:"none",title:"网络异常请稍后再试"}),i.setData({loading:!1}),t.abrupt("return");case 17:if("1023"!==p.code){t.next=20;break}return r.default.toLogin(),t.abrupt("return");case 20:i.isCheckIn(s);case 21:t.next=28;break;case 23:t.prev=23,t.t0=t.catch(3),wx.showToast({icon:"none",title:"网络异常请稍后再试"}),(0,a.sgmLog)(3,"小程序-扫码中间页-绑定-catch异常",{res:resBindData,pin:c}),i.setData({loading:!1});case 28:case"end":return t.stop()}}),n,null,[[3,23]])})))()},isAuth:function(e){var r=this;return n(t().mark((function n(){var i,s,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,d("isAuthorize",{},"POST");case 2:if(i=t.sent,(0,a.sgmLog)(3,"小程序-扫码中间页-isAuthorize-结果",{res:i,pin:(0,o.getPtPin)()}),"0000"!==i.code){t.next=13;break}s="/billoflading/pages/doctorTakePatient/index?doctorId="+e.doctorId,e.groupId&&(s=s+"&groupId="+e.groupId),e.projectId&&(s=s+"&projectId="+e.projectId),i.data||(c="/billoflading/pages/doctorTakePatient/index?doctorId=".concat(e.doctorId),e.groupId&&(c=c+"&groupId="+e.groupId),e.projectId&&(c=c+"&projectId="+e.projectId),s="/pages/authorize/index?url=".concat(encodeURIComponent(c))),(0,a.sgmLog)(3,"小程序-扫码中间页-跳转1",{url:s,pin:(0,o.getPtPin)()}),wx.redirectTo({url:s}),t.next=18;break;case 13:if(!i.errMsg){t.next=17;break}return wx.showToast({icon:"none",title:"网络异常请稍后再试"}),r.setData({loading:!1}),t.abrupt("return");case 17:wx.showToast({icon:"none",title:"授权失败请重试"});case 18:case"end":return t.stop()}}),n)})))()},isCheckIn:function(e){var r=this;return n(t().mark((function n(){var s,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return(0,a.sgmLog)(3,"小程序-扫码中间页-已绑定",{pin:(0,o.getPtPin)()}),s={doctorId:e.doctorId,serviceType:1,businessType:1},t.next=4,d("getRedirectUrl",s,"POST");case 4:if(c=t.sent,(0,a.sgmLog)(3,"小程序-扫码中间页-getRedirectUrl-结果",{res:c,pin:(0,o.getPtPin)()}),"0000"!==c.code){t.next=10;break}c.data.includes("clinic/reviews/edit")?r.isAuth(e):i.default.redirectToH5({page:"https:"+c.data+"&Sence=isReport"}),t.next=15;break;case 10:if(!c.errMsg){t.next=14;break}return wx.showToast({icon:"none",title:"网络异常请稍后再试"}),r.setData({loading:!1}),t.abrupt("return");case 14:wx.showToast({icon:"none",title:c.msg});case 15:case"end":return t.stop()}}),n)})))()},oldBind:function(e,t){var n="https://m.healthjd.com/mid_page/minProgram.html?doctorId=".concat(e.doctorId);e.groupId&&(n=n+"&groupId="+e.groupId),e.projectId&&(n=n+"&projectId="+e.projectId);var r="https://".concat(t.url,"/wxmp/login?appid=").concat(t.appid,"&loginType=2&returnUrl=").concat(encodeURIComponent(n));i.default.redirectToH5({page:encodeURIComponent(r)})}});
},{isPage:true,isComponent:true,currentFile:'pages/middlePage/index.js'});require("pages/middlePage/index.js");