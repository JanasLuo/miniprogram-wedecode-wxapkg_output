$gwx33_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx33_XC_8 || [];
function gz$gwx33_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx33_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx33_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx33_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'db_return_app'])
Z([3,'auth_layout'])
Z([3,'tapCheckLogin'])
Z([3,'auth_content'])
Z([3,'onChooseAvatar'])
Z([3,'avatar-wrapper'])
Z([3,'chooseAvatar'])
Z([3,'avatar'])
Z([[2,'||'],[[7],[3,'avatarUrl']],[[7],[3,'defaultAvatarUrl']]])
Z([[2,'&&'],[[7],[3,'authConfig']],[[6],[[7],[3,'authConfig']],[3,'guideWord']]])
})(__WXML_GLOBAL__.ops_cached.$gwx33_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx33_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx33_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx33_XC_8=true;
var x=['./pages/market/directory/publicauthorize/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx33_XC_8_1()
var c0F=_n('perinfo-protect-float')
_(r,c0F)
var hAG=_n('returnApp')
_rz(z,hAG,'clazz',0,e,s,gg)
_(r,hAG)
var oBG=_n('view')
_rz(z,oBG,'class',1,e,s,gg)
var oDG=_mz(z,'view',['bind:tap',2,'class',1],[],e,s,gg)
var lEG=_mz(z,'button',['bind:chooseavatar',4,'class',1,'openType',2],[],e,s,gg)
var aFG=_mz(z,'cimage',['class',7,'src',1],[],e,s,gg)
_(lEG,aFG)
_(oDG,lEG)
_(oBG,oDG)
var cCG=_v()
_(oBG,cCG)
if(_oz(z,9,e,s,gg)){cCG.wxVkey=1
}
cCG.wxXCkey=1
_(r,oBG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx33_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx33_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/directory/publicauthorize/index.wxml'] = [$gwx33_XC_8, './pages/market/directory/publicauthorize/index.wxml'];else __wxAppCode__['pages/market/directory/publicauthorize/index.wxml'] = $gwx33_XC_8( './pages/market/directory/publicauthorize/index.wxml' );
	;__wxRoute = "pages/market/directory/publicauthorize/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/directory/publicauthorize/index.js";define("pages/market/directory/publicauthorize/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../cwx/cwx"),n=require("./../videoTaskPage/api"),r=require("../../common/utils.js");(0,a.CPage)({pageId:"10650066338",checkPerformance:!0,isForceShowAuthorization:!0,data:{isForceShowAuthorization:!0,pageId:"10650066338",pageConfig:{},pageOption:{},authConfig:{},activityId:"",avatarUrl:void 0,defaultAvatarUrl:"https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0",nickName:void 0},onLoad:function(a){var n=this;return t(e().mark((function i(){return e().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:console.log("授权页面",a),r.getOpenid(t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("Wzw"),e.next=3,n.checkLogin();case 3:return Object.keys(a).forEach((function(e){wx.j("BIa");try{a[e]&&"string"==typeof a[e]&&[""].includes(e)&&(a[e]=JSON.parse(a[e]))}catch(e){}})),n.setData({pageOption:a}),e.next=7,n.getActivityConf(a.activityId||"");case 7:case"end":return e.stop()}}),t)})))),n.logTrace("onLoad","进入授权页面",a||{});case 3:case"end":return i.stop()}}),i)})))()},onShow:function(){var a=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.checkWxSdk();case 2:case"end":return e.stop()}}),t)})))()},checkWxSdk:function(){wx.j("llI");try{var e,t=(null===a.cwx||void 0===a.cwx||null===(e=a.cwx.getSystemInfoSync())||void 0===e?void 0:e.SDKVersion)||"0";r.compareVersion(t,"2.21.2")>=0||wx.showModal({title:"提示",content:"您的微信版本过低，无法参与活动。建议您升级微信版本。",showCancel:!1,complete:function(){wx.j("zsC"),a.cwx.navigateBack()}})}catch(e){}},checkLogin:function(e){wx.j("mg5"),a.cwx.user.checkLoginStatusFromServer((function(e){wx.j("k2H"),e||a.cwx.user.login({param:{sourceId:"market",cancelLogin:!0}})}))},exportCtripOss:function(e,t){wx.j("fqU"),wx.getFileSystemManager().readFile({filePath:e,encoding:"base64",success:function(e){wx.j("UZG");var a="data:image/png;base64,"+e.data;t(a)}})},getActivityConf:function(a){var r=this;return t(e().mark((function t(){var i,c,o,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(wx.j("iJ0"),a){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,(0,n.apiServer)("getActivityConfig",{activityId:a});case 5:i=e.sent,(c=i.data)&&0===c.errcode&&(o=c.activityCustomfields,s=o.authConfig?JSON.parse(o.authConfig):{},r.setData({activityId:a||"",authConfig:s,pageConfig:o||{}}));case 8:case"end":return e.stop()}}),t)})))()},tapCheckLogin:function(){var n=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(wx.j("nfc"),a.cwx.user.isLogin()){e.next=4;break}return e.next=4,n.checkLogin();case 4:case"end":return e.stop()}}),t)})))()},onChooseAvatar:function(e){wx.j("PaL");var t=e.detail.avatarUrl;this.setData({avatarUrl:t}),this.logTrace("onChooseAvatar","获取用户选择的头像",e.detail||"")},changeUserNick:function(e){wx.j("fiS"),this.setData({nickName:e.detail.value}),this.logTrace("changeUserNick","获取用户填写的昵称",e.detail||"")},authWechatUserInfo:function(e){wx.j("39l");var t={activityId:"MKT_APP_COMMON_ACTIVITY",openId:a.cwx.cwx_mkt.openid,nickName:e.nickName,headImage:e.avatarUrl};console.log("上报授权authWechatUserInfo接口入参",t),r.fetch("16575","authWechatUserInfo",t).then((function(e){wx.j("T8l"),console.log("授权返回值",e)}))},submit:function(){var i=this;return t(e().mark((function t(){var c,o,s,u,f;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("G6T"),e.next=3,i.checkLogin();case 3:if(c=i.data,o=c.avatarUrl,s=c.nickName,u=c.pageOption,o){e.next=6;break}return e.abrupt("return",wx.showToast({title:"请选择您的头像",icon:"none",mask:!0}));case 6:if(s){e.next=8;break}return e.abrupt("return",wx.showToast({title:"请选择您的昵称",icon:"none",mask:!0}));case 8:f=r.nowTimeStemp("number",0),i.exportCtripOss(o,(function(e){wx.j("PY5"),(0,n.apiUpload)("","",{base64Str:e}).then((function(e){if(wx.j("XCv"),!e||!e.data||200!=e.statusCode)return wx.showToast({title:"头像上传失败，请稍后再试",icon:"none",mask:!0});var t={avatarUrl:e.data.url,nickName:s,updateTime:f};i.authWechatUserInfo(t),i.logTrace("authWechatUserInfo","更新用户微信头像昵称",t||{}),wx.setStorageSync(u.local||"videoTaskAuth",t),setTimeout((function(){wx.j("x4e"),a.cwx.navigateBack({delta:1,fail:function(){wx.j("Vak"),wx.showToast({title:"提交成功, 请手动返回上一页",icon:"none",mask:!0})}})}),300)}))}));case 10:case"end":return e.stop()}}),t)})))()},logTrace:function(e,t,n){wx.j("s1c");try{var r={actioncode:e||"o_market_videoTask_dev",actionName:"微信授权页面",actionMsg:t||"",openid:a.cwx.cwx_mkt.openid,content:n||"",PageActivity:this.data.activityId||""};this.ubtDevTrace(194579,r),this.ubtTrace(201002,r)}catch(e){console.log("中转页埋点报错",e)}}});
},{isPage:true,isComponent:true,currentFile:'pages/market/directory/publicauthorize/index.js'});require("pages/market/directory/publicauthorize/index.js");