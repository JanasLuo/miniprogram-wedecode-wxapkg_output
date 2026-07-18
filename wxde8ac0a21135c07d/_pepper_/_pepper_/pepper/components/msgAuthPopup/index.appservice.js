$gwx46_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_23 || [];
function gz$gwx46_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scale'])
Z([[2,'&&'],[[7],[3,'isPopupShow']],[[7],[3,'isShow']]])
Z([[2,'!'],[[7],[3,'isShowTip']]])
Z([3,'popup-img'])
Z([3,'aspectFit'])
Z([[7],[3,'imgUrl']])
Z([a,[3,'msg-tip '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[7],[3,'subscribeIds']],[[2,'>'],[[6],[[7],[3,'subscribeIds']],[3,'length']],[1,2]]],[[2,'<='],[[7],[3,'screenWidth']],[1,375]]],[1,'msg-tip-small'],[1,'']]])
Z([[7],[3,'tipImgSrc']])
Z([[7],[3,'tipStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_23=true;
var x=['./pepper/components/msgAuthPopup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_23_1()
var cHM=_mz(z,'popup',['animType',0,'isPopupShow',1],[],e,s,gg)
var hIM=_v()
_(cHM,hIM)
if(_oz(z,2,e,s,gg)){hIM.wxVkey=1
var oJM=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(hIM,oJM)
}
else{hIM.wxVkey=2
var cKM=_mz(z,'image',['class',6,'src',1,'style',2],[],e,s,gg)
_(hIM,cKM)
}
hIM.wxXCkey=1
hIM.wxXCkey=3
hIM.wxXCkey=3
_(r,cHM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/components/msgAuthPopup/index.wxml'] = [$gwx46_XC_23, './pepper/components/msgAuthPopup/index.wxml'];else __wxAppCode__['pepper/components/msgAuthPopup/index.wxml'] = $gwx46_XC_23( './pepper/components/msgAuthPopup/index.wxml' );
	;__wxRoute = "pepper/components/msgAuthPopup/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/components/msgAuthPopup/index.js";define("pepper/components/msgAuthPopup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,s=require("../../../@babel/runtime/helpers/createForOfIteratorHelper"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../utils/utils"),u=require("../../utils/cache"),a=t(require("../../../npm/dayjs/dayjs.min.js")),l=e(require("../../services/statistics/lx/home")),c=require("../../utils/mpSubscriptionUtils"),p=require("../../utils/pepperGetApp"),g=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0}),d=null;Component({properties:{isPopupShow:{type:Boolean,value:!1,observer:function(e){e&&this.show()}},fromUIBtn:{type:Boolean,value:!1},isUseCacheSetting:{type:Boolean,value:!1},justApply:{type:Boolean,value:!1},needShowToast:{type:Boolean,value:!1},needAvoidBusyTime:{type:Boolean,value:!1},title:{type:String,value:"每日 10:00 上新"},desc:{type:String,value:"吃喝玩乐都上圈圈"},btnText:{type:String,value:"立即开启"},imgUrl:{type:String,value:"https://p0.meituan.net/scarlett/f1ce84b5738dc3467e7e1af6c595737f61298.png"},subscribeIds:{type:Array,value:["newGood"]},talentSubscribeIds:{type:Array,value:[]},isOnlyShowTip:{type:Boolean,value:!1},tipImgSrc:{type:String,value:"https://p0.meituan.net/scarlett/c76969ea65b2dc372eb3c9585103128715385.png"},tipStyle:{type:String,value:""},isSlientAuth:{type:Boolean,value:!1},isUseWxSubscribeInterface:{type:Boolean,value:!0}},data:{isShow:!1,isShowTip:!1,forMt:!0},attached:function(){d=null!=d?d:(0,p.getPepperApp)(),this.storageInfo={}},methods:{rejectCount:0,storageInfo:null,subscribeList:[],show:function(){var e=this;return n(r().mark((function t(){var s,u,a,h,v,f,b,y,m,T,S,M,A,C,w,E,I,P,x,j,R;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(d=null!=d?d:(0,p.getPepperApp)(),h=null==d?void 0:d.globalData,v=h.userInfo,f=h.systemInfo,b=e.properties,y=b.subscribeIds,m=b.justApply,T=b.fromUIBtn,S=b.talentSubscribeIds,M=b.needAvoidBusyTime,A=b.isUseCacheSetting,C=b.isOnlyShowTip,w=b.isSlientAuth,E=void 0!==w&&w,e.setData({screenWidth:null==f?void 0:f.screenWidth}),v&&(null==y?void 0:y.length)){t.next=7;break}return e.close(),t.abrupt("return");case 7:if(I=v.isTalent,P=y,(null==S?void 0:S.length)&&I&&P.push.apply(P,i(S)),x=(0,c.getMsgSubscribeConfig)(),e.subscribeList=P.map((function(e){return null==x?void 0:x[e]})).filter((function(e){return e})),null===(s=e.subscribeList)||void 0===s?void 0:s.length){t.next=15;break}return e.close(),t.abrupt("return");case 15:if(t.prev=15,j=g.getStorageSync((0,c.getMsgSubscribeStorageKey)()),R=j||{},e.storageInfo=R,e.subscribeList=null===(u=e.subscribeList)||void 0===u?void 0:u.filter((function(e){return!(R[e.id]&&!T&&(R[e.id].rejectCount>=3&&!M||+new Date<R[e.id].endTime))})),null===(a=e.subscribeList)||void 0===a?void 0:a.length){t.next=24;break}return e.close(),T&&e.showErrorToast(),t.abrupt("return");case 24:t.next=29;break;case 26:t.prev=26,t.t0=t.catch(15),e.storageInfo={};case 29:(0,c.checkLongAgreeByMsgItem)(e.subscribeList,!!A||!T).then(function(){var t=n(r().mark((function t(s){var i,n;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=0,t.t0=r().keys(s);case 2:if((t.t1=t.t0()).done){t.next=10;break}if(n=t.t1.value,!0===(null==s?void 0:s[n])&&i++,null!==(null==s?void 0:s[n])){t.next=8;break}return m?(e.setData({isShow:!0,isShowTip:!0}),(0,o.triggerEvent)(e,"msgAuthShow",s),C||e.subscribe()):(e.setData({isShow:!0,isShowTip:!1}),l.default.commonReport(l.LxHomeIds.msgAuthMV,{data:{status:1}})),t.abrupt("return");case 8:t.next=2;break;case 10:if(T&&(e.showErrorToast(),(0,o.triggerEvent)(e,"showToastEnd",s)),!E||i!==Object.keys(s||{}).length){t.next=14;break}return t.next=14,(0,c.applyMessageAuthByMsgType)(y,{isOnlyApplyAuth:!0,isSlientAuth:!0}).then((function(t){(0,o.triggerEvent)(e,"longSlientAuthSuccess",t)})).catch((function(){}));case 14:e.close();case 15:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}(),(function(){e.showErrorToast(),e.close()}));case 30:case"end":return t.stop()}}),t,null,[[15,26]])})))()},showErrorToast:function(){var e;(null===(e=this.properties)||void 0===e?void 0:e.needShowToast)&&(0,o.showToast)("已操作完成")},close:function(){var e=this;this.setData({isShow:!1},(function(){(0,o.triggerEvent)(e,"onClose")}))},accept:function(){var e,t=this,s=arguments.length>0&&void 0!==arguments[0]&&arguments[0],r=arguments.length>1?arguments[1]:void 0,i=null;i=(null===(e=this.properties)||void 0===e?void 0:e.needAvoidBusyTime)?(0,a.default)().add(1,"day").hour(2).minute(0).valueOf():(0,a.default)().add(1,"day").hour(11).minute(31).valueOf();var n=null,o=!1;r.forEach((function(e){n=t.storageInfo[e.id]||{},e.status===c.MPMsgType.SHORT_ACCEPT||e.status===c.MPMsgType.SHORT_REJECT?(o=!0,t.storageInfo[e.id]={rejectCount:(null==e?void 0:e.status)===(null===c.MPMsgType||void 0===c.MPMsgType?void 0:c.MPMsgType.SHORT_ACCEPT)?(null==n?void 0:n.rejectCount)?n.rejectCount+=1:1:(null==e?void 0:e.status)===(null===c.MPMsgType||void 0===c.MPMsgType?void 0:c.MPMsgType.SHORT_REJECT)?3:0,endTime:(null==e?void 0:e.status)===(null===c.MPMsgType||void 0===c.MPMsgType?void 0:c.MPMsgType.SHORT_ACCEPT)?i:null}):t.storageInfo[e.id]={}})),o&&(0,u.setStorage)((0,c.getMsgSubscribeStorageKey)(),this.storageInfo),l.default.commonReport(l.LxHomeIds.msgAuthStatusMV,{data:{type:s?1:2}})},reject:function(e,t){var s=this,r=null,i=!1;(t||this.subscribeList).forEach((function(e){r=s.storageInfo[e.id]||{},t&&e.status!==c.MPMsgType.SHORT_REJECT?s.storageInfo[e.id]={}:(i=!0,s.storageInfo[e.id]={rejectCount:t?(null==r?void 0:r.rejectCount)?r.rejectCount+=1:1:3,endTime:null})})),i&&(0,u.setStorage)((0,c.getMsgSubscribeStorageKey)(),this.storageInfo),l.default.commonReport(l.LxHomeIds.msgAuthStatusMV,{data:{type:3}}),e||(0,o.triggerEvent)(this,"msgAuthReject")},subscribe:function(e){var t,r=this;e&&(0,o.triggerEvent)(this,"msgAuthNoticeConfirm"),(0,o.triggerEvent)(this,"msgAuthShow"),this.setData({isShowTip:!0}),l.default.commonReport(l.LxHomeIds.msgAuthGoMC,{data:{status:1}}),(0,c.applyMessageAuthByMsgIdConfigs)(this.subscribeList,!1,!0,null===(t=this.properties)||void 0===t?void 0:t.isUseWxSubscribeInterface).then((function(e){var t,i=!1,n=-1,u=s(e);try{for(u.s();!(t=u.n()).done;){var a=t.value;if(a.status===c.MPMsgType.LONG_ACCEPT||a.status===c.MPMsgType.SHORT_ACCEPT){i=!0,n=null==a?void 0:a.status;break}}}catch(e){u.e(e)}finally{u.f()}i?((0,o.triggerEvent)(r,"msgAuthAccept",e),r.accept(n===(null===c.MPMsgType||void 0===c.MPMsgType?void 0:c.MPMsgType.LONG_ACCEPT),e)):r.reject(!1,e)})).catch((function(e){(0,o.triggerEvent)(r,"msgAuthError",e),r.reject()})).finally((function(){return r.close()}))},cancel:function(){(0,o.triggerEvent)(this,"msgAuthNoticeCancel"),this.reject(!0),this.close()}}});
},{isPage:false,isComponent:true,currentFile:'pepper/components/msgAuthPopup/index.js'});require("pepper/components/msgAuthPopup/index.js");