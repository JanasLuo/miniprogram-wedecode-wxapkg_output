$gwx10_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_62 || [];
function gz$gwx10_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'yugao-box'])
Z([[7],[3,'followLoad']])
Z([[7],[3,'subscribeBoxShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_62=true;
var x=['./tool-package/pages/live-room/components/channel-notice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_62_1()
var b7R=_n('view')
_rz(z,b7R,'class',0,e,s,gg)
var o8R=_v()
_(b7R,o8R)
if(_oz(z,1,e,s,gg)){o8R.wxVkey=1
}
var x9R=_v()
_(b7R,x9R)
if(_oz(z,2,e,s,gg)){x9R.wxVkey=1
}
o8R.wxXCkey=1
x9R.wxXCkey=1
_(r,b7R)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/channel-notice/index.wxml'] = [$gwx10_XC_62, './tool-package/pages/live-room/components/channel-notice/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/channel-notice/index.wxml'] = $gwx10_XC_62( './tool-package/pages/live-room/components/channel-notice/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/channel-notice/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/channel-notice/index.js";define("tool-package/pages/live-room/components/channel-notice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../../../service/getWxOpenId.js")),a=s(require("../../../../../service/subscribe.js")),n=s(require("../../../../../utils/debounce.js")),o=s(require("../../../../../utils/dayjs.js")),c=s(require("../../../../../service/user.js"));function s(e){return e&&e.__esModule?e:{default:e}}function u(e){return e>9?e:"0".concat(e)}Component({properties:{itemdata:{type:[null,Object]},followLoad:{type:Boolean,value:!1},followed:{type:Boolean,value:!1}},data:{defaultHeadImg:"",subscribeBoxShow:!1,subscribeId:0,countDownFormat:""},lifetimes:{attached:function(){var e=this.data.itemdata,t=getCurrentPages();this.$page=t[t.length-1],this.getSubscribeStatus();var r=(0,o.default)().valueOf(),a=e.startTimeStamp-r;this.countDownFunc(a)}},methods:{followClick:function(){this.triggerEvent("click")},subscribeClick:(0,n.default)((function(){var n=this,o=this.data.itemdata,s=o.roomId,u=o.roomStatus,i=o.liveAlbumId,d=o.memberInfo.authorId,l=c.default.getUser();getApp().AH_STAT.Event.stat("evt","click","auto_mini_live_report_re_click",{userid:l?l.userid:0,roomId:s,roomStatus:u,authorId:d,liveAlbumId:i,sourceid:this.$page.data.sourceid});a.default.subscribeClick("b-APXi0G2Adq11mQBc59ShWc9VHq9dR-HmCdxFNyGpw",t(e().mark((function t(){var o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,r.default)();case 2:o=e.sent,a.default.action(35,s,-1,o).then((function(e){n.setData({subscribeId:e})}));case 4:case"end":return e.stop()}}),t)}))),!1,!1,"/tool-package/pages/live-room/index?objectid=".concat(s,"&sourceid=").concat(this.$page.data.sourceid))}),300),unSubscribeClick:(0,n.default)(t(e().mark((function t(){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r=this.data.subscribeId,a.default.cancle(r),this.setData({subscribeId:0});case 3:case"end":return e.stop()}}),t,this)}))),300),headError:function(){this.setData({defaultHeadImg:"https://x.autoimg.cn/news/miniprogram/touxiang2.png"})},countDownFunc:function(e){var t=this;if(e<1e3)return this.setData({countDownFormat:"0秒"}),void this.triggerEvent("refresh");var r=function(e){var t=Math.floor(e/1e3/60/60/24);if(e<=0||t>30)return"已结束";var r=Math.floor(e/1e3/60/60%24),a=Math.floor(e/1e3/60%60),n=Math.floor(e/1e3%60);if(0===t&&0===r&&0===a)return"".concat(u(n),"秒");if(0===t&&0===r)return"".concat(u(a),"分").concat(u(n),"秒");if(0===t)return"".concat(u(r),"时").concat(u(a),"分").concat(u(n),"秒");return"".concat(t,"天 ").concat(u(r),"时").concat(u(a),"分").concat(u(n),"秒")}(e);this.setData({countDownFormat:r},(function(){t.__countTimers=setTimeout((function(){t.countDownFunc(e-1e3)}),1e3)}))},getSubscribeStatus:function(){var n=this;return t(e().mark((function t(){var o,c,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=n.data.itemdata.roomId,c=0,e.next=4,(0,r.default)();case 4:return s=e.sent,e.prev=5,e.next=8,a.default.status(35,o,-1,s);case 8:c=e.sent,e.next=14;break;case 11:e.prev=11,e.t0=e.catch(5),console.error(e.t0);case 14:n.setData({subscribeBoxShow:!0,subscribeId:c});case 15:case"end":return e.stop()}}),t,null,[[5,11]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/channel-notice/index.js'});require("tool-package/pages/live-room/components/channel-notice/index.js");