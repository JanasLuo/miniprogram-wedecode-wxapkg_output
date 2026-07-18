$gwx83_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_26 || [];
function gz$gwx83_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gotoLiveRoom'])
Z([3,'notice-remind'])
Z([[2,'!'],[[7],[3,'hasData']]])
Z(z[1])
Z([3,'jfs-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'tipsData']],[3,'imgUrl']])
Z([3,'140'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_26=true;
var x=['./pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_26_1()
var hOG=_mz(z,'view',['catchtap',0,'class',1,'hidden',1,'id',2],[],e,s,gg)
var oPG=_mz(z,'jfs-image',['lazyLoad',-1,'class',4,'mode',1,'src',2,'width',3],[],e,s,gg)
_(hOG,oPG)
_(r,hOG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml'] = [$gwx83_XC_26, './pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml'] = $gwx83_XC_26( './pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/live/noticeRemind/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/live/noticeRemind/index.js";define("pages/jd_live/components/liveRoom/live/noticeRemind/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var i=require("../../../../../../bases/component"),t=e(require("../../../../self_npm/miniprogram-computed/index")),a=e(require("../../../../emitter/index")),n=e(require("../../../../utils/jumpUtils")),s=e(require("../../../../utils/mping")),r=e(require("../../../../utils/remindTools")),d={showPopCard:[{top:"-120px",opacity:0},{ease:"ease-out",top:"80px",opacity:1}],hidePopCard:[{top:"80px",opacity:1},{ease:"ease-in",top:"-120px",opacity:0}]};new i.JDComponent({behaviors:[t.default],properties:{currentLiveId:{type:String,value:""},clearScreen:{type:Boolean,value:!1}},data:{tipsData:{},hasData:!1},watch:{clearScreen:function(){this.$clearTimeout(this.popcardTimer),this.clearAnimation("#notice-remind")}},lifetimes:{attached:function(){this.displayTips=this.displayTips.bind(this),this.subscribeCallback=this.subscribeCallback.bind(this);var e=this.properties.currentLiveId;a.default.on("show-notice-remind-"+e,this.displayTips)},detached:function(){this.$clearTimeout(this.popcardTimer);var e=this.properties.currentLiveId;a.default.off("show-notice-remind-"+e,this.displayTips)}},methods:{displayTips:function(e){var i=this;if(!this.properties.clearScreen){var t=e.remindId,a=e.liveId,n=r.default.checkRemind("notice-"+t),o=n?2:1;this.$clearTimeout(this.popcardTimer),this.clearAnimation("#notice-remind"),this.setData({tipsData:e,hasData:!0,remindStatus:n},function(){i.animate("#notice-remind",d.showPopCard,300),i.popcardTimer=i.$setTimeout(function(){i.hiddenTips()},15e3)}),s.default.exposure({eventId:"WJDLive_Live_Remind_Cart_Expo",payload:{liveId:a,remindId:t,type:o}})}},hiddenTips:function(){var e=this;this.animate("#notice-remind",d.hidePopCard,300,function(){e.setData({tipsData:{},hasData:!1,remindStatus:!1}),e.clearAnimation("#notice-remind")})},subscribe:function(e){var i=this.data,t=i.remindStatus,a=i.tipsData,n=a.remindId,r=a.liveId,d=t?2:1;s.default.click({eventId:"WJDLive_Live_Remind_Button",payload:{liveId:r,remindId:n,type:d},event:e})},subscribeCallback:function(e){var i=this.data.tipsData,t=i.remindId,a=i.startTime,n=e.successful,s=e.type;n&&(1===s?(r.default.addRemind("notice-"+t,a),this.setData({remindStatus:!0})):(r.default.removeRemind("notice-"+t),this.setData({remindStatus:!1})))},gotoLiveRoom:function(e){var i=this.data,t=i.remindStatus,a=i.tipsData,r=a.remindId,d=a.liveId,o=t?2:1,p=n.default.navigateToLiveRoom({liveId:r});s.default.click({eventId:"WJDLive_Live_Remind_Cart",payload:{liveId:d,remindId:r,type:o},target:p,event:e})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/live/noticeRemind/index.js'});require("pages/jd_live/components/liveRoom/live/noticeRemind/index.js");