$gwx15_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_0 || [];
function gz$gwx15_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([[2,'==='],[[7],[3,'entering']],[1,0]])
Z([[2,'>'],[[7],[3,'entering']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_0=true;
var x=['./modules/x/realname/realname.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_0_1()
var oB=_n('view')
_rz(z,oB,'bind:touchstart',0,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,2,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/x/realname/realname.wxml'] = [$gwx15_XC_0, './modules/x/realname/realname.wxml'];else __wxAppCode__['modules/x/realname/realname.wxml'] = $gwx15_XC_0( './modules/x/realname/realname.wxml' );
	;__wxRoute = "modules/x/realname/realname";__wxRouteBegin = true;__wxAppCurrentFile__="modules/x/realname/realname.js";define("modules/x/realname/realname.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/objectSpread2"),n=(e=require("../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},a=require("../../../@babel/runtime/helpers/asyncToGenerator");var r=getApp({allowDefault:!0}).tms,o=r.getReporter().report,s=r.createRequest(),i=!1;Page({data:{from:"",authInfo:{},peopleInfo:{name:"",ID:""},entering:-1},buttonClicked:!1,onLoad:function(e){var t=this,n=e.from;this.setData({from:n}),this.eventChannel=this.getOpenerEventChannel(),o({26:"T",27:"T035",40:n}),wx.onAppShow((function(e){if(!i){var n,a;i=!i;var r=null==e||null===(n=e.referrerInfo)||void 0===n||null===(a=n.extraData)||void 0===a?void 0:a.auth_code;r&&t.authRealname(r)}}))},onShow:function(){var e=this;return a(n.default.mark((function t(){var a,r,o,s,i;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading({title:"加载中...",mask:!0}),e.checkComplete(),t.next=4,e.getAuthInfo();case 4:o=t.sent,e.buttonClicked=!1,1===(null==o||null===(a=o.checkResult)||void 0===a?void 0:a.verifyOpenId[0])&&0===(null==o||null===(r=o.checkResult)||void 0===r?void 0:r.verifyRealName)?(s=e.IDDesens(o.credId,4,1),i=e.nameDesens(o.realName,1,0),e.setData({authInfo:o,entering:0,"peopleInfo.name":i,"peopleInfo.ID":s})):e.checkComplete(),wx.hideLoading();case 8:case"end":return t.stop()}}),t)})))()},authRealname:function(e){var t=this;return a(n.default.mark((function a(){var i,u,c,p,d,l,f,h,m,I,g;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return wx.showLoading({title:"加载中...",mask:!0}),n.next=3,r.getLoginInfo();case 3:return i=n.sent,u=i.openId,c=wx.getStorageSync("tempCredInfo"),p=c.tempCredId,d=c.tempCredName,l={appCode:2,authCode:e,credId:p,credType:0,mchId:"1800007825",openId:u,realName:d,reqId:"",reqSource:"sinan-mp"},n.next=9,s.post("basic/realname/auth",l);case 9:if(f=n.sent,1!==(null==(h=f.resData)?void 0:h.verifyOpenId[0])||0!==(null==h?void 0:h.verifyRealName)){n.next=22;break}return n.next=14,t.getAuthInfo();case 14:m=n.sent,I=t.IDDesens(m.credId||p,4,1),g=t.nameDesens(m.realName||d,1,0),t.setData({authInfo:m,entering:0,"peopleInfo.name":g,"peopleInfo.ID":I}),wx.showToast({title:"实名验证成功",icon:"none",duration:2e3}),m.credId||o({26:"T",27:"T040",39:d,40:p}),n.next=24;break;case 22:setTimeout((function(){wx.showToast({title:"验证失败，请检查姓名与证件类型、证件号码是否匹配",icon:"none",duration:2e3})}),300),o({26:"T",27:"T041",39:d,40:p});case 24:return n.abrupt("return",h);case 25:case"end":return n.stop()}}),a)})))()},checkRealnameInfo:function(){return!(!/^[\u4e00-\u9fa5·]{2,20}$/.test(this.data.peopleInfo.name)||!/^\d{17}[0-9X]$/.test(this.data.peopleInfo.ID))},getAuthInfo:function(){return a(n.default.mark((function e(){var t,a,o,i,u;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getLoginInfo();case 2:return t=e.sent,a=t.openId,o={appCode:2,credType:0,mchId:"1800007825",openId:a,reqId:"",reqSource:"sinan-mp"},e.next=7,s.post("basic/realname/info",o);case 7:return i=e.sent,u=i.resData,e.abrupt("return",u);case 10:case"end":return e.stop()}}),e)})))()},getAuthStatus:function(){var e=this;return a(n.default.mark((function a(){var u,c,p,d,l,f,h,m;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(!e.buttonClicked){n.next=2;break}return n.abrupt("return");case 2:if(e.buttonClicked=!0,e.checkRealnameInfo()){n.next=7;break}return wx.showToast({title:"请输入正确的姓名和身份证号码",icon:"none",duration:2e3}),e.buttonClicked=!1,n.abrupt("return");case 7:return u=e.data.peopleInfo,c=u.ID,p=u.name,wx.setStorageSync("tempCredInfo",{tempCredId:c,tempCredName:p}),o({26:"T",27:"T036"}),n.next=12,r.getLoginInfo();case 12:return d=n.sent,l=d.openId,f={openid:l,api_version:"1.0",mch_id:"1800007825",appid:"wx65cc950f42e8fff1",response_type:"code",scope:"pay_identity",sign_type:"HMAC-SHA256",nonce_str:Date.now().toString(26)},n.next=17,s.post("basic/realname/sign",{mchId:"1800007825",signType:1,body:f});case 17:h=n.sent,m=h.resData.sign,wx.navigateToMiniProgram({appId:"wx88736d7d39e2eda6",path:"pages/oauth/authindex",envVersion:"release",extraData:t({sign:m},f),success:function(){i=!1}});case 20:case"end":return n.stop()}}),a)})))()},nameInput:function(e){this.setData({"peopleInfo.name":e.detail.value}),this.checkComplete()},credidInput:function(e){this.setData({"peopleInfo.ID":e.detail.value}),this.checkComplete()},getComplete:function(){this.checkComplete()},checkComplete:function(){var e=1;this.checkRealnameInfo()&&(e=2),this.setData({entering:e})},IDDesens:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1,a=new RegExp("(\\w{".concat(t,"})\\w*(\\w{").concat(n,"})"),"g"),r=e.substr(0,e.length-t-n).replace(/./g,"*");return e.replace(a,"$1".concat(r,"$2"))},nameDesens:function(e,t,n){for(var a=e.length-t-n,r="",o=0;o<a;o++)r+="*";return e.substring(0,t)+r+e.substring(e.length-n)},goAuth:function(){var e=this;return a(n.default.mark((function t(){var a,r,o,i,u,c,p,d,l,f,h;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a={errMsg:"",auth:0===e.data.entering},r=e.data.authInfo,o=r.realName,i=r.credId,u=JSON.stringify({realName:o,credId:i,timestamp:Date.now()}),c="","hlzh"===e.data.from&&(c="60425"),""===c){t.next=13;break}return t.next=8,s.post("basic/security/encode",{rawStr:u,mpId:c});case 8:p=t.sent,d=p.resData,f=(l=d||{}).encrStr,h=l.seqId,a.encryptData=encodeURIComponent(f),a.encryptId=h;case 13:e.eventChannel&&e.eventChannel.emit("onMessage",a),wx.navigateBack();case 15:case"end":return t.stop()}}),t)})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"goAuth",type:"bind:tap"},{name:"nameInput",type:"bind:input"},{name:"getComplete",type:"bind:blur"},{name:"credidInput",type:"bind:input"},{name:"getAuthStatus",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/x/realname/realname.js'});require("modules/x/realname/realname.js");