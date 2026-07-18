$gwx83_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_47 || [];
function gz$gwx83_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'liveData']])
Z([[7],[3,'pullFlowData']])
Z([[7],[3,'subsGuider']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_47=true;
var x=['./pages/jd_live/components/topCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_47_1()
var oTL=_mz(z,'notice-video',['liveData',0,'pullFlowData',1],[],e,s,gg)
_(r,oTL)
var lUL=_n('subscribe-guider')
_rz(z,lUL,'props',2,e,s,gg)
_(r,lUL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/topCard/index.wxml'] = [$gwx83_XC_47, './pages/jd_live/components/topCard/index.wxml'];else __wxAppCode__['pages/jd_live/components/topCard/index.wxml'] = $gwx83_XC_47( './pages/jd_live/components/topCard/index.wxml' );
	;__wxRoute = "pages/jd_live/components/topCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/topCard/index.js";define("pages/jd_live/components/topCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../bases/component"),i=e(require("../../self_npm/miniprogram-computed/index")),o=require("../../utils/util"),s=e(require("../../utils/mping")),r=require("../../api/common"),n=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}(require("../../../../common/subscribe-guider/helper")),u=e(require("../../utils/jumpUtils")),a=require("../../utils/common"),c=e(require("../../utils/loginUtils")),l=require("../../behaviors/exposureBP");new t.JDComponent({pureDataPattern:/^_/,behaviors:[l.exposureBPAfterAction,i.default],properties:{liveId:{type:String},liveData:{type:Object,value:{}},pullFlowData:{type:Object,value:{}}},data:{currentTime:o.LiveDate.serverNow(),remindStatus:!1,showNoticeRemind:!1,showCountdown:!1,subsGuider:null,subClick:!1},computed:{remindBtnType:function(e){return e.remindStatus?2:1},countdown:function(e){var t=e.liveData.publishTime?e.liveData.publishTime-e.currentTime:1/0;return Math.round(t/1e3)}},watch:{liveId:function(e){var t=this;e&&(0,r.subscribeCheck)(e).then(function(e){if(e.code===r.SUCCESS_CODE&&e.subCode===r.SUCCESS_CODE){var i=e.data||{},o=i.subscribeStatus,s=void 0===o?2:o,n=i.templateId,u=void 0===n?"":n;t.setData({remindStatus:1==s,_msgTemplateId:u,showNoticeRemind:!!u}),t.$setTimeout(function(){t.createExposureBP("#subscribe-btn","subscribeExpo")},1e3)}console.log("countdown 预约状态",e)})},liveData:function(e){var t=e.publishTime,i=o.LiveDate.serverNow(),s=t-i;this.setData({showCountdown:s>1e3&&s<864e5,currentTime:i})},currentTime:function(e){var t=this,i=this.data,s=i.showCountdown,r=i.liveData.publishTime;s&&e<r?(this.$clearTimeout(this.countdownTimer),this.countdownTimer=this.$setTimeout(function(){t.setData({currentTime:o.LiveDate.serverNow()})},1e3)):this.setData({showCountdown:!1})}},lifetimes:{detached:function(){this.$clearTimeout(this.countdownTimer)}},methods:{subscribe:function(e){var t=this,i=this.properties.liveData,o=i.isLogin,r=this.data.remindBtnType;1==o?c.default.checkLogin().then(function(i){if(i)t.doSubscribe(e);else{var o=encodeURIComponent((0,a.getCurrentPagePath)());u.default.redirectToLogin({returnPage:o})}}):this.doSubscribe(e),s.default.click({eventId:"W_jdgwxcx_LiveReserveButton1",store:{live:i},payload:{type:r},event:e})},doSubscribe:function(){var e=this,t=this.properties.liveData.liveId,i=this.data,o=i.remindBtnType,s=i._msgTemplateId;this.setData({subClick:!0}),1==o?(n.delayShow({page:this,delay:700}),wx.requestSubscribeMessage({tmplIds:[s],success:function(i){var o=i[s];"accept"===o?(e.setData({remindStatus:!0}),(0,r.subscribeReport)({liveId:t,type:1}),wx.showToast({icon:"none",title:"您已订阅消息提醒~"})):"reject"===o&&e.$setTimeout(function(){n.guide2Setting({page:e})},300),console.log("subscribe",o)},fail:function(t){20004===t.errCode?e.$setTimeout(function(){n.guide2Setting({page:e})},300):wx.showToast({icon:"none",title:"订阅失败了，稍后再试试"}),console.log("subscribe",t)},complete:function(){console.log("subscribe complete"),n.hide(),e.setData({subClick:!1})}})):((0,r.subscribeReport)({liveId:t,type:2}),this.setData({remindStatus:!1,subClick:!1}))},reloadData:function(){this.triggerEvent("reload",{},{bubbles:!0,composed:!0})},subscribeExpo:function(e){var t=this.data,i=t.liveData,o=t.remindBtnType;s.default.exposure({eventId:"W_jdgwxcx_LiveReserveButtonExpo",store:{live:i},payload:{type:o}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/topCard/index.js'});require("pages/jd_live/components/topCard/index.js");