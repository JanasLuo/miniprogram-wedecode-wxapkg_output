$gwx83_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_25 || [];
function gz$gwx83_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'height: 100vh'])
Z([3,'aspectRatioChange'])
Z([3,'errorHandler'])
Z([3,'receivefirstidr'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'pullFlow']],[3,'screen']],[1,0]],[1,'fill'],[1,'contain']])
Z([3,'player'])
Z([3,'live'])
Z([[2,'?:'],[[7],[3,'linkMode']],[1,'contain'],[1,'cover']])
Z([[7],[3,'poster']])
Z([[7],[3,'safeArea']])
Z([[7],[3,'showMini']])
Z([[2,'?:'],[[6],[[7],[3,'pullFlow']],[3,'videoUrl']],[[6],[[7],[3,'pullFlow']],[3,'videoUrl']],[1,'']])
Z([[7],[3,'clearScreen']])
Z([[7],[3,'live']])
Z([[7],[3,'pullFlow']])
Z([[7],[3,'viewer']])
Z([3,'chat-area'])
Z(z[16])
Z([[7],[3,'chat']])
Z(z[13])
Z(z[18])
Z(z[13])
Z([3,'bottom-bar'])
Z(z[13])
Z([[7],[3,'popCard']])
Z([3,'onShowBag'])
Z(z[13])
Z([[7],[3,'liveId']])
Z([[2,'||'],[[6],[[7],[3,'live']],[3,'newSkuNum']],[[6],[[7],[3,'live']],[3,'skuNum']]])
Z(z[14])
Z([[7],[3,'show']])
Z([[7],[3,'sku']])
Z([[7],[3,'isShow']])
Z([[7],[3,'showError']])
Z([[7],[3,'errMsg']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_25=true;
var x=['./pages/jd_live/components/liveRoom/live/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_25_1()
var f9F=_n('view')
_rz(z,f9F,'style',0,e,s,gg)
var hAG=_mz(z,'player',['bind:aspectratiochange',1,'bind:playererror',1,'bind:receivefirstidr',2,'fillMode',3,'id',4,'mode',5,'objectFit',6,'poster',7,'safeArea',8,'showMini',9,'src',10],[],e,s,gg)
_(f9F,hAG)
var oBG=_n('view')
_rz(z,oBG,'hidden',12,e,s,gg)
var oDG=_mz(z,'status-bar',['live',13,'pullFlow',1,'viewer',2],[],e,s,gg)
_(oBG,oDG)
var lEG=_mz(z,'view',['class',16,'id',1],[],e,s,gg)
var aFG=_mz(z,'chat',['chat',18,'live',1],[],e,s,gg)
_(lEG,aFG)
var tGG=_n('barrage')
_rz(z,tGG,'chat',20,e,s,gg)
_(lEG,tGG)
var eHG=_n('announcement')
_rz(z,eHG,'live',21,e,s,gg)
_(lEG,eHG)
_(oBG,lEG)
var bIG=_n('view')
_rz(z,bIG,'class',22,e,s,gg)
var oJG=_mz(z,'pop-card',['live',23,'popupSkuCardV1',1],[],e,s,gg)
_(bIG,oJG)
var xKG=_n('share')
_(bIG,xKG)
var oLG=_mz(z,'shopbag',['bind:showBag',25,'live',1,'liveId',2,'num',3,'pullFlow',4,'showComponent',5,'sku',6],[],e,s,gg)
_(bIG,oLG)
_(oBG,bIG)
var cCG=_v()
_(oBG,cCG)
if(_oz(z,32,e,s,gg)){cCG.wxVkey=1
}
cCG.wxXCkey=1
_(f9F,oBG)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,33,e,s,gg)){c0F.wxVkey=1
var fMG=_n('error')
_rz(z,fMG,'errMsg',34,e,s,gg)
_(c0F,fMG)
}
c0F.wxXCkey=1
c0F.wxXCkey=3
_(r,f9F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/index.wxml'] = [$gwx83_XC_25, './pages/jd_live/components/liveRoom/live/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/index.wxml'] = $gwx83_XC_25( './pages/jd_live/components/liveRoom/live/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/live/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/live/index.js";define("pages/jd_live/components/liveRoom/live/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../bases/component"),i=e(require("../../../self_npm/miniprogram-computed/index")),a=require("../../../utils/common"),o=e(require("../../../utils/jumpUtils")),s=require("../../../utils/webSocket"),n=e(require("../../../utils/mping")),r=e(require("../live-behavior")),h=e(require("../../../emitter/index")),l=require("../../../api/common"),p=require("../../../utils/PopUpUtils"),c=e(p),d={showPopCard:[{transformOrigin:"0 0",scale:[0],opacity:0},{ease:"ease",transformOrigin:"0 0",scale:[1],opacity:1}],hidePopCard:[{transformOrigin:"0 0",scale:[1],opacity:1},{ease:"ease",transformOrigin:"0 0",scale:[0],opacity:0}],smallChat:[{width:"calc(100vw - 69px)"},{ease:"ease",width:"calc(100vw - 145px)"}],largeChat:[{width:"calc(100vw - 145px)"},{ease:"ease",width:"calc(100vw - 69px)"}]};new t.JDComponent({behaviors:[r.default,i.default],watch:{show:function(e){var t=this.properties.liveId,i=this.data.live,a=i.pin,o=i.nickName;e&&(this.getShareInfo(),this.connectWebSocket({liveId:t,pin:a,nickName:o}),this.echoHistoryChat()),e&&this.player?this.player.play():this.player&&this.player.pause()},live:function(e){e.liveId&&this.data.show&&(this.getShareInfo(),this.pageShowExpo()),e.activityRemind&&e.activityRemind.length>0&&e.activityRemind.forEach(function(e){})},"pullFlow.**":function(e){if(e&&"1"===e.screen){var t=wx.getMenuButtonBoundingClientRect(),i=t.top,a=t.height;this.data.recordDistance=i+a+40,this.setData({safeArea:{top:this.data.recordDistance}})}else this.setData({safeArea:{top:0}});this.watchPullFlowStatusChange(e.status)},clearScreen:function(){this.clearAnimation("#pop-card"),this.clearAnimation("#chat-area"),this.$clearTimeout(this.popcardTimer)}},properties:{poster:{type:String,value:""},pullFlow:{type:Object,value:{}},liveId:{type:String,value:""},sku:{type:String,value:""},show:{type:Boolean,value:!0}},data:{safeArea:{top:0},recordDistance:0,isShow:!1,blurFlag:!1,linkMode:!1,player:null,keyboardHeight:0,chat:{},clearScreen:!1,popCard:{},couponStatus:0,couponErrorMsg:"",exclusivePriceInfo:null},lifetimes:{ready:function(){this.player=this.selectComponent("#player"),this.properties.show&&this.player&&this.player.play(),this.watchPullFlowStatusChange(this.properties.pullFlow.status),this.popUpItem=new p.PopUpItem(p.PopUpType.INPUT,this.changeInputState.bind(this),this.changeInputState.bind(this))},detached:function(){(0,s.globalDestroy)(this.properties.liveId),c.default.shift(this.popUpItem),this.pageHideExpo()}},pageLifetimes:{show:function(){this.pageShowExpo()},hide:function(){this.pageHideExpo()}},methods:{pageShowExpo:function(){this.showPageExpo||(this.showPageExpo=!0,this.hidePageExpo=!1,this.enterTime=Date.now(),n.default.exposure({eventId:"W_jdgwxcx_LiveRoomEnterExpo",store:{live:this.data.live}}))},pageHideExpo:function(){if(!this.hidePageExpo&&this.enterTime){var e=Date.now()-this.enterTime;this.showPageExpo=!1,this.hidePageExpo=!0,this.enterTime=null,n.default.exposure({eventId:"W_jdgwxcx_LiveRoomLeaveExpo",store:{live:this.data.live},payload:{duration:e}})}},errorHandler:function(e){var t=this,i=e.detail.errMsg;this.setData({showError:!0,errMsg:i},function(){t.player.pause()})},watchPullFlowStatusChange:function(e){var t=this;10===e?this.setData({showError:!0,errMsg:"主播休息去啦，请稍候！"},function(){t.player.pause()}):11===e?this.setData({showError:!0,errMsg:"主播开小差啦，请稍候！"},function(){t.player.pause()}):this.data.showError&&1===e&&this.setData({showError:!1},function(){t.player.play()})},onShowBag:function(e){var t=this.data.pullFlow.screen;t&&"1"===t&&(e.detail.show?this.setData({safeArea:{top:0}}):this.setData({safeArea:{top:this.data.recordDistance}}))},changeInputState:function(){var e=this;this.data.isShow?(wx.offKeyboardHeightChange(),this.setData({isShow:!1,blurFlag:!1,keyboardHeight:0})):(wx.onKeyboardHeightChange(function(t){t.height!==e.data.keyboardHeight&&e.setData({keyboardHeight:t.height})}),this.setData({isShow:!0},function(){e.setData({blurFlag:!0})}))},changeState:function(e){c.default.push(this.popUpItem),n.default.click({eventId:"W_jdgwxcx_LiveRoomChatClick",store:{live:this.data.live},event:e})},reloadState:function(){c.default.shift(this.popUpItem)},isFilterMsg:function(e){var t=this.data.live,i=t.liveId,a=t.author,o=t.nickName;return(0,l.msgFilterWithEidToM)({liveId:i,authorId:a&&a.authorId,content:e,nickName:o}).then(function(e){var t=e.code,i=e.subCode,a=e.data;return 0===t&&0===i&&"1"===a.isFilter&&(wx.showToast({title:a.msg||"系统升级，暂不支持发言哦!",icon:"none",duration:2e3}),!0)})},sendChatContent:function(e){var t=this,i=e.detail,n="confirm"===e.type?i.value:i.value.content,r=this.data.live,h=r.pin,l=r.config,p=r.nickName,c=r.liveId,d=r.isPlus;if(n)if(h)!l||l.isBindPhone?this.isFilterMsg(n).then(function(e){if(!e){var i=(0,a.getChatGroupUpData)({type:"viewer_send_message",content:n,nickName:p,pin:h,groupid:c,plus:d});(0,s.globalSendMsg)(t.data.live.liveId,i,!0)}}):wx.showModal({title:"温馨提示",content:"依据《网络安全法》和相关规定，为保障您正常发布信息，请完成手机号验证！",confirmText:"去绑定",cancelText:"取消",success:function(e){e.confirm&&t.$goto("https://sec.m.jd.com/todo/modifyMobile?s=1")}});else{var u=encodeURIComponent((0,a.getCurrentPagePath)());o.default.redirectToLogin({returnPage:u}).then(function(){t.sendChatContent()})}else console.log("typeContent",n)},autoSendMsg:function(e){var t=e.detail.msg,i=this.data.live,o=i.pin,n=i.nickName,r=i.liveId,h=i.isPlus,l=(0,a.getChatGroupUpData)({type:"viewer_send_message",content:t,nickName:n,pin:o,groupid:r,plus:h});(0,s.globalSendMsg)(this.data.live.liveId,l,!0)},receivefirstidr:function(){this.triggerEvent("receivefirstidr")},aspectRatioChange:function(e){"9:8"===e.detail.aspectRatio?this.setData({linkMode:!0}):this.setData({linkMode:!1})},onClearScreen:function(){this.setData({clearScreen:!this.data.clearScreen})},displayPopCard:function(e){var t=this,i=this.data.live,a=void 0===i?{}:i,o=(e||{}).popupSkuCardV1,s=void 0===o?{}:o;console.log("》======","popCard",Object.prototype.toString.call(e).split(" ")[1].split("]")[0],"======》",e,a);var r=s.popType,h=s.skuStatus,l=s.benefitTag,p=void 0===l?{}:l,c=s.displayTime,u=void 0===c?2e4:c;1!=r||0!=h||p.benefitTagType&&2!=p.benefitTagType||(this.$clearTimeout(this.popcardTimer),this.setData({popCard:s}),n.default.exposure({eventId:"W_jdgwxcx_Liveroom_popupproductcard",store:{live:this.data.live},payload:{item:s}}),this.animate("#pop-card",d.showPopCard,600),this.animate("#chat-area",d.smallChat,600),-1!=u&&(this.popcardTimer=this.$setTimeout(function(){console.log("hide popcard"),t.animate("#pop-card",d.hidePopCard,300,function(){t.clearAnimation("#pop-card")}),t.animate("#chat-area",d.largeChat,300,function(){t.clearAnimation("#chat-area")})},u)))},hiddenPopCard:function(e){if(e){var t=this.data.popCard;e.sku===t.skuId&&this.closePopCard()}},closePopCard:function(){var e=this;this.$clearTimeout(this.popcardTimer),this.animate("#pop-card",d.hidePopCard,300,function(){e.clearAnimation("#pop-card"),e.setData({popCard:null})}),this.animate("#chat-area",d.largeChat,300,function(){e.clearAnimation("#chat-area")})},displayNoticeRemind:function(e){var t=this.properties.liveId;h.default.trigger("show-notice-remind-"+t,e)},followAuthor:function(){var e=this.data.live.author.authorId;(0,l.followAuthorToM)({authorId:e,op:1}).then(function(e){var t=e.code,i=e.subCode,a=e.data;t===l.SUCCESS_CODE&&i===l.SUCCESS_CODE&&1===a.followStatus&&console.log(a.msg||"关注主播成功")})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/live/index.js'});require("pages/jd_live/components/liveRoom/live/index.js");