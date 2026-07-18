$gwx_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];
function gz$gwx_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'tms-user-profile-wrap '],[[2,'?:'],[[7],[3,'ready']],[1,''],[1,'tms-user-profile-loading']]])
Z([[7],[3,'readOnly']])
Z([[2,'==='],[[7],[3,'type']],[1,'userAvatarUrl']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[7],[3,'forceUpdate']],[[2,'!'],[[7],[3,'userAvatarUrl']]]],[[2,'==='],[[7],[3,'userAvatarUrl']],[[7],[3,'tmsDefaultAvatarUrl']]]],[[2,'==='],[[7],[3,'userAvatarUrl']],[[7],[3,'wxDefaultAvatarUrl']]]])
Z([3,'handleAvatarChoose'])
Z([3,'preventTap'])
Z([3,'tms-user-profile-user-avatar'])
Z([3,'userAvatarUrl'])
Z([3,'chooseAvatar'])
Z([[7],[3,'useSlot']])
Z([3,'handleAvatarTap'])
Z(z[6])
Z(z[7])
Z(z[9])
Z([3,'handleNickNameTap'])
Z([3,'userNickName'])
Z(z[9])
Z([3,'handleNickNameInputCancel'])
Z([3,'handleNickNameInputConfirm'])
Z([3,'取消'])
Z([3,'确定'])
Z([3,'dialog-box'])
Z([3,'nickname-input-dialog'])
Z([[7],[3,'showNickNameInput']])
Z([3,'请输入昵称'])
Z([3,'99999'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_3=true;
var x=['./components/user-profile/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_3_1()
var cJD=_n('view')
_rz(z,cJD,'class',0,e,s,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,1,e,s,gg)){hKD.wxVkey=1
}
else{hKD.wxVkey=2
var oLD=_v()
_(hKD,oLD)
if(_oz(z,2,e,s,gg)){oLD.wxVkey=1
var cMD=_v()
_(oLD,cMD)
if(_oz(z,3,e,s,gg)){cMD.wxVkey=1
var oND=_mz(z,'button',['bindchooseavatar',4,'catchtap',1,'class',2,'data-type',3,'openType',4],[],e,s,gg)
var lOD=_v()
_(oND,lOD)
if(_oz(z,9,e,s,gg)){lOD.wxVkey=1
var aPD=_n('slot')
_(lOD,aPD)
}
else{lOD.wxVkey=2
}
lOD.wxXCkey=1
_(cMD,oND)
}
else{cMD.wxVkey=2
var tQD=_mz(z,'view',['catchtap',10,'class',1,'data-type',2],[],e,s,gg)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,13,e,s,gg)){eRD.wxVkey=1
var bSD=_n('slot')
_(eRD,bSD)
}
else{eRD.wxVkey=2
}
eRD.wxXCkey=1
_(cMD,tQD)
}
cMD.wxXCkey=1
}
else{oLD.wxVkey=2
var oTD=_mz(z,'view',['catchtap',14,'data-type',1],[],e,s,gg)
var xUD=_v()
_(oTD,xUD)
if(_oz(z,16,e,s,gg)){xUD.wxVkey=1
var oVD=_n('slot')
_(xUD,oVD)
}
else{xUD.wxVkey=2
}
xUD.wxXCkey=1
_(oLD,oTD)
}
oLD.wxXCkey=1
}
hKD.wxXCkey=1
_(r,cJD)
var fWD=_mz(z,'tms-dialog',['showCancelButton',-1,'bind:on-cancel',17,'bind:on-confirm',1,'cancelText',2,'confirmText',3,'containerClass',4,'id',5,'show',6,'title',7,'zIndex',8],[],e,s,gg)
_(r,fWD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/user-profile/index.wxml'] = [$gwx_XC_3, './components/user-profile/index.wxml'];else __wxAppCode__['components/user-profile/index.wxml'] = $gwx_XC_3( './components/user-profile/index.wxml' );
	;__wxRoute = "components/user-profile/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/user-profile/index.js";define("components/user-profile/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../@babel/runtime/helpers/objectSpread2"),r=(e=require("../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},a=require("../../@babel/runtime/helpers/asyncToGenerator");var n=getApp({allowDefault:!0}),u=getApp({allowDefault:!0}).tms,s=u.getEventDispatcher(),i=n.user_ed,c=null,o=function(){var e=a(r.default.mark((function e(){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!c){e.next=2;break}return e.abrupt("return",c);case 2:return c=u.createRequest().post("user/getinfo").then((function(e){var t=e.errCode,r=e.resData,a=void 0===r?{}:r;return t?c=null:setTimeout((function(){c=null}),1e3),{userNickName:a.nickname,userAvatarUrl:a.headImgUrl}})).catch((function(){return c=null,{}})),e.abrupt("return",c);case 4:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}();Component({properties:{type:{type:String,value:"userAvatarUrl"},defaultText:{type:String,value:"微信用户"},defaultAvatar:{type:String,value:"https://3gimg.qq.com/pcmap/tx_mycar/icon/avatar.png"},authDesc:{type:String,value:"提供更好的出行服务"},readOnly:{type:Boolean,value:!1},forceUpdate:{type:Boolean,value:!1},useSlot:{type:Boolean,value:!1}},data:{ready:!1,userAvatarUrl:"",userNickName:"",tmsDefaultAvatarUrl:"https://3gimg.qq.com/pcmap/tx_mycar/icon/avatar.png",wxDefaultAvatarUrl:"https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132",showNickNameInput:!1,nickNameInput:""},created:function(){var e=this;return a(r.default.mark((function t(){var a,n,u,c;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return console.log("mycar组件-user-profile"),t.next=3,e.renderUserProfile();case 3:a=e.data,n=a.userAvatarUrl,u=a.userNickName,c=a.type,e.triggerEvent("ready",{userAvatarUrl:n,userNickName:u,type:c}),s.bind("userProfileUpdate",(function(t){var r=t.detail;return null==e?void 0:e.setData(r,(function(){console.log("dispatch_success",r)}))})),i.bind("userInfoUpdate",(function(t){var r=t.detail;return null==e?void 0:e.setData(r,(function(){console.log("user_ed_dispatch_success",r)}))}));case 7:case"end":return t.stop()}}),t)})))()},pageLifetimes:{show:function(){this.data.ready&&this.renderUserProfile()},hide:function(){c=null}},methods:{renderUserProfile:function(){var e=this;return a(r.default.mark((function a(){var n;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,o();case 2:return n=r.sent,r.next=5,e.setData(t(t({},n),{},{ready:!0}));case 5:case"end":return r.stop()}}),a)})))()},handleNickNameTap:function(e){var t=this;return a(r.default.mark((function a(){var n,u,s,i;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(u=t.data,s=u.userNickName,i=u.userAvatarUrl,!u.forceUpdate&&s&&"微信用户"!==s){r.next=4;break}return t.setData({showNickNameInput:!0}),r.abrupt("return");case 4:t.triggerEvent("tap",{userNickName:s,userAvatarUrl:i,type:null===(n=e.target.dataset)||void 0===n?void 0:n.type});case 5:case"end":return r.stop()}}),a)})))()},handleNickNameInputConfirm:function(){var e=this;return a(r.default.mark((function t(){var a,n,i,o;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.data,n=a.userAvatarUrl,i=a.nickNameInput,!/\/+|\<+|\>+/g.test(i)){t.next=6;break}return setTimeout((function(){wx.showToast({title:"输入内容不应含<>/",icon:"none"})}),300),t.abrupt("return");case 6:if(""!==i.trim()){t.next=9;break}return setTimeout((function(){wx.showToast({title:"没有输入昵称，请重新填写",icon:"none"})}),300),t.abrupt("return");case 9:return t.next=11,u.createRequest().post("user/info",{nickName:i,avatarUrl:n});case 11:o=t.sent,0===o.errCode&&(wx.showToast({icon:"success",title:"更新成功"}),c=null,s.dispatch({type:"userProfileUpdate",detail:{userNickName:i,userAvatarUrl:n}})),e.setData({showNickNameInput:!1}),e.triggerEvent("tap",{userNickName:i,userAvatarUrl:n,type:"userNickName"});case 16:case"end":return t.stop()}}),t)})))()},getByteLen:function(e){for(var t=0,r=0;r<e.length;r++){var a=e.charCodeAt(r);t+=a>=0&&a<=128?1:2}return t},handleNickNameChange:function(e){var t=e.detail.value;this.getByteLen(t)>32?this.setData({nickNameInput:this.data.nickNameInput}):this.setData({nickNameInput:t})},handleNickNameInputCancel:function(e){var t,r=this.data,a=r.userNickName,n=r.userAvatarUrl;this.setData({showNickNameInput:!1}),this.triggerEvent("tap",{userNickName:a,userAvatarUrl:n,type:null===(t=e.target.dataset)||void 0===t?void 0:t.type})},handleAvatarTap:function(e){var t=this;return a(r.default.mark((function a(){var n,u,s,i;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:u=t.data,s=u.userNickName,i=u.userAvatarUrl,t.triggerEvent("tap",{userNickName:s,userAvatarUrl:i,type:null===(n=e.target.dataset)||void 0===n?void 0:n.type});case 2:case"end":return r.stop()}}),a)})))()},preventTap:function(){},handleAvatarChoose:function(e){var t=this;return a(r.default.mark((function a(){var n,i,o,l,p,d,f,v;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return i=e.detail.avatarUrl,r.next=3,u.createRequest().upload("user/uploadavatar",i,{});case 3:o=r.sent,l=o.errCode,p=o.resData,d=o.errMsg,f=null==p?void 0:p.nickname,v=null==p?void 0:p.headImgUrl,0===l?(wx.showToast({icon:"success",title:"更新成功"}),c=null,s.dispatch({type:"userProfileUpdate",detail:{userNickName:f,userAvatarUrl:v}})):wx.showToast({icon:"none",title:d||"更新失败"}),t.triggerEvent("tap",{userNickName:f,userAvatarUrl:v,type:null===(n=e.target.dataset)||void 0===n?void 0:n.type});case 11:case"end":return r.stop()}}),a)})))()},uploadInfo:function(e){s.dispatch({type:"userProfileUpdate",detail:e})}}});
},{isPage:false,isComponent:true,currentFile:'components/user-profile/index.js'});require("components/user-profile/index.js");