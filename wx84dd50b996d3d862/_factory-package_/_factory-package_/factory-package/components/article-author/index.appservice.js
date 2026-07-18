$gwx12_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_2 || [];
function gz$gwx12_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'avatarClick'])
Z([a,[3,'article__author__livebox article__author__livebox--'],[[7],[3,'isLiving']]])
Z([[6],[[7],[3,'memberInfo']],[3,'isBlueVip']])
Z([3,'loginSuccess'])
Z([3,'appLogin'])
Z([3,'1000'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_2=true;
var x=['./factory-package/components/article-author/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_2_1()
var xQ=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,2,e,s,gg)){oR.wxVkey=1
}
oR.wxXCkey=1
_(r,xQ)
var fS=_mz(z,'app-user-login',['bind:success',3,'id',1,'zIndex',2],[],e,s,gg)
_(r,fS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/article-author/index.wxml'] = [$gwx12_XC_2, './factory-package/components/article-author/index.wxml'];else __wxAppCode__['factory-package/components/article-author/index.wxml'] = $gwx12_XC_2( './factory-package/components/article-author/index.wxml' );
	;__wxRoute = "factory-package/components/article-author/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/article-author/index.js";define("factory-package/components/article-author/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=o(require("../../../utils/debounce.js")),r=o(require("../../../service/user")),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=s(t);if(a&&a.has(e))return a.get(e);var r={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=n?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(r,i,o):r[i]=e[i]}r.default=e,a&&a.set(e,r);return r}(require("../../utils/api")),i=require("../../utils/handleApiUrlToMini");function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(s=function(e){return e?a:t})(e)}function o(e){return e&&e.__esModule?e:{default:e}}Component({properties:{objectid:Number,contentType:Number,isVideo:{type:Boolean,value:!1},memberInfo:{type:Object,value:{},observer:function(e){this.getUserFollowStatus()}}},data:{_isWaitFollowClick:!1,_isPageHideBack:!1,avatarDefault:"",followState:!1,isLiving:!1,liveJumpUrl:""},lifetimes:{attached:function(){this.getAuthorLiveStatus()}},pageLifetimes:{show:function(){this.data._isWaitFollowClick&&this.getUserFollowStatus(),this.data._isPageHideBack&&(this.data._isPageHideBack=!1,this.getUserFollowStatus())},hide:function(){this.data._isPageHideBack=!0}},methods:{avatarError:function(){this.setData({avatarDefault:"https://x.autoimg.cn/news/miniprogram/touxiang2.png"})},avatarClick:(0,a.default)((function(){var e=this.data,t=e.objectid,a=e.contentType,r=e.liveJumpUrl;if(r){var n="";1===a&&(n="auto_houtaiwenzhang_livestatusavatar_click"),7===a&&(n="auto_zy_houtaishiping_livestatusavatar_click"),[2,4].includes(a)&&(n="auto_3gcwenzhang_livestatusavatar_click"),[3,5].includes(a)&&(n="auto_3gcshiping_livestatusavatar_click"),getApp().AH_STAT.Event.stat("evt","click",n,{objectid:t}),wx.navigateTo({url:r,fail:function(e){"navigateTo:fail webview count limit exceed"===e.errMsg&&wx.redirectTo({url:r})}})}}),300),loginSuccess:function(){this.getUserFollowStatus()},followClick:(0,a.default)((function(e){var t=this.data,a=t.isVideo,r=t.objectid,n=t.memberInfo.brandUserId;a&&getApp().AH_STAT.Event.stat("evt","click","auto_zy_houtaishipin_guanzhu_click",{objectid:r,brandUserId:n}),!a&&getApp().AH_STAT.Event.stat("evt","click","auto_zy_wenzhang_guanzhu_click",{objectid:r,brandUserId:n}),this.setFollow()}),300),unFollowClick:(0,a.default)((function(e){this.cancelFollow()}),300),setFollow:function(){var a=this;return t(e().mark((function t(){var i,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=a.data.memberInfo.brandUserId,s=r.default.getUser()){e.next=5;break}return r.default.appLogin({statArgv:{source:0}},a),e.abrupt("return",!1);case 5:return e.prev=5,e.next=8,n.setUserAttentionAdd({userId:i,authorization:s.session,autohomeua:getApp().globalData.autohomeua});case 8:e.sent.result&&a.getUserFollowStatus(),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(5),console.error(e.t0);case 15:case"end":return e.stop()}}),t,null,[[5,12]])})))()},cancelFollow:function(){var a=this;return t(e().mark((function t(){var i,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=a.data.memberInfo.brandUserId,s=r.default.getUser()){e.next=4;break}return e.abrupt("return",!1);case 4:return e.prev=4,e.next=7,n.setUserAttentionCancel({userId:i,authorization:s.session,autohomeua:getApp().globalData.autohomeua});case 7:e.sent.result&&a.getUserFollowStatus(),e.next=14;break;case 11:e.prev=11,e.t0=e.catch(4),console.error(e.t0);case 14:case"end":return e.stop()}}),t,null,[[4,11]])})))()},getUserFollowStatus:function(){var a=this;return t(e().mark((function t(){var i,s,o,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=a.data.memberInfo.brandUserId,s=r.default.getUser()){e.next=4;break}return e.abrupt("return",!1);case 4:return e.prev=4,e.next=7,n.getUserAttentionState({userId:i,authorization:s.session});case 7:o=e.sent,u=o.result.followState,a.setData({followState:u}),a.data._isWaitFollowClick&&!u&&a.setFollow(),e.next=16;break;case 13:e.prev=13,e.t0=e.catch(4),console.error(e.t0);case 16:case"end":return e.stop()}}),t,null,[[4,13]])})))()},getAuthorLiveStatus:function(){var a=this;return t(e().mark((function t(){var r,s,o,u,l,c,p,d,f,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=a.data,s=r.objectid,o=r.contentType,u=r.memberInfo.brandUserId,e.prev=1,e.next=4,n.getOpenMainPageTabDataLiveingDetail({factoryUserId:u});case 4:if((l=e.sent).result){e.next=7;break}throw l;case 7:if(c=l.result,p=c.livepublishstatus,d=c.jumpUrl,1===(p*=1)){e.next=11;break}throw l;case 11:f="",d&&d.h5&&(f=(0,i.handleUrl2Path)(d.h5)),a.setData({isLiving:1===p,liveJumpUrl:f}),h="",1===o&&(h="auto_houtaiwenzhang_livestatusavatar_show"),[2,4].includes(o)&&(h="auto_3gcwenzhang_livestatusavatar_show"),[3,5].includes(o)&&(h="auto_3gcshiping_livestatusavatar_show"),7===o&&(h="auto_zy_houtaishiping_livestatusavatar_show"),getApp().AH_STAT.Event.stat("evt","show",h,{objectid:s}),e.next=25;break;case 22:e.prev=22,e.t0=e.catch(1),console.error(e.t0);case 25:case"end":return e.stop()}}),t,null,[[1,22]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/article-author/index.js'});require("factory-package/components/article-author/index.js");