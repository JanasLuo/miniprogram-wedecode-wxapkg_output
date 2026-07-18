$gwx81_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx81_XC_0 || [];
function gz$gwx81_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx81_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx81_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx81_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'dateList']],[[2,'>'],[[6],[[7],[3,'dateList']],[3,'length']],[1,1]]])
Z([[7],[3,'openSubscribeModal']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx81_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx81_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx81_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx81_XC_0=true;
var x=['./pages/marketing/free_charge/components/jdc-marketing-calendar/skin1/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx81_XC_0_1()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
var fE=_n('subscribeModal')
_rz(z,fE,'openSubscribeModal',2,e,s,gg)
_(oD,fE)
}
oD.wxXCkey=1
oD.wxXCkey=3
}
xC.wxXCkey=1
xC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx81_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx81_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/free_charge/components/jdc-marketing-calendar/skin1/index.wxml'] = [$gwx81_XC_0, './pages/marketing/free_charge/components/jdc-marketing-calendar/skin1/index.wxml'];else __wxAppCode__['pages/marketing/free_charge/components/jdc-marketing-calendar/skin1/index.wxml'] = $gwx81_XC_0( './pages/marketing/free_charge/components/jdc-marketing-calendar/skin1/index.wxml' );
	;__wxRoute = "pages/marketing/free_charge/components/jdc-marketing-calendar/skin1/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/free_charge/components/jdc-marketing-calendar/skin1/index.js";define("pages/marketing/free_charge/components/jdc-marketing-calendar/skin1/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e.default=t,e}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(t[a]=o[a])}return t},o=require("../../../../../../bases/component"),a=function(t){return t&&t.__esModule?t:{default:t}}(require("../behavior.js")),s=require("../common/zw-report"),i=t(require("../common/stream-constants")),r=t(require("../../../../../../common/toast/toast")),n=t(require("../common/util")),d=require("../api"),c="Zg035pHqQ_2zmBjiQuO9l2KbuBXgdwEEfYf5it8ssrg";new o.JDComponent({behaviors:[a.default],properties:{list:{type:Object,value:{}}},data:{mpmStyle:{},dateList:[],stateConfig:{doing:{state:0,text:"疯抢中"},do:{state:1,text:"提醒我"},done:{state:2,text:"已预约"}},openSubscribeModal:!1},ready:function(){this.loadData()},methods:{loadData:function(){var t=this;console.log("11111111111>>>this.data.list",this.data.list);var o=this.data.list.dateList,a=void 0===o?[]:o;this.setData({mpmStyle:this.data.list});var s=a.map(function(o){return e({},o,{name:n.getDateMonthAndDay(o.date),btnText:t.data.stateConfig.doing.text,state:t.data.stateConfig.doing.state})});this.setData({dateList:s}),this.loadSubscribeStatus(s)},loadSubscribeStatus:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];console.log("===========: ",t);var o=this,a=[];t&&t.forEach(function(t){a.push((0,d.querySubscribe)({activityId:t.activityId,templateIds:c}))}),Promise.all(a).then(function(t){console.log("---------: ",t);var a=o.data.dateList,s=void 0===a?[]:a;return t&&t.forEach(function(t,a){if(0===t.code&&0===t.subCode&&t.data&&t.data.templateIds){var i=t.data.templateStatus,r=void 0===i?{}:i;0===r[c]&&(s[a]=e({},s[a],{btnText:o.data.stateConfig.do.text,state:o.data.stateConfig.do.state})),1===r[c]&&(s[a]=e({},s[a],{btnText:o.data.stateConfig.done.text,state:o.data.stateConfig.done.state}))}}),o.setData({dateList:s}),s.map(function(t){return t.state})}).then(function(t){console.log("-------states: ",t),o.reportCompFloorExpo(t)})},clickCard:function(t){},clickCardButton:function(t){var e=t.currentTarget.dataset,o=e.item,a=e.index;o.state===this.data.stateConfig.do.state&&(this.reportCardClick({index:a}),this.requestSubscribeMessage(o,a))},doPushOnOff:function(t,o){var a=this,s=t.activityId,i=void 0===s?"":s;console.log("调用后台订阅活动预约提醒接口 === ",t),(0,d.reportSubscribe)({activityId:i,templateIds:c}).then(function(t){if(console.log("调用后台接口阅活动预约提醒 出参::: ",t),0==t.code&&0===t.subCode){var s=a.data.dateList,i=void 0===s?[]:s;i[o]=e({},i[o],{btnText:a.data.stateConfig.done.text,state:a.data.stateConfig.done.state}),a.setData({dateList:i}),r.show({icon:"none",content:"您已订阅成功，活动开始时我们将提醒您~"})}else r.show({icon:"none",content:t.message||"订阅失败"})})},showOpenSettingConfirm:function(){this.setData({openSubscribeModal:!0})},requestSubscribeMessage:function(t,e){var o=this;console.log("调起客户端小程序订阅消息界面---: "),wx.canIUse("requestSubscribeMessage")?(this.reportSubscribeResultExpo(),wx.requestSubscribeMessage({tmplIds:[c],success:function(a){console.log("调起客户端小程序订阅消息界面成功---res",a),"requestSubscribeMessage:ok"==a.errMsg&&("accept"===a[c]?(o.reportSubscribeResultClick({status:1}),o.doPushOnOff(t,e)):"reject"===a[c]&&o.reportSubscribeResultClick({status:2}))},fail:function(t){console.error("调起客户端小程序订阅消息界面失败 res: ",t),20004==t.errCode&&o.showOpenSettingConfirm()}})):r.show({content:"当前版本过低暂无法使用该功能，请升级至微信最新版本",duration:3e3})},reportCompFloorExpo:function(t){(0,s.ZwReportExpo)({pageId:i.PAGEID,eid:i.FLOOR_EXPO,eparam:{floorid:this.data.list.floorId,button_state:t}})},reportCardClick:function(t){var e=t.index;(0,s.ZwReportClick)({pageId:i.PAGEID,eid:i.DATECARD_CLICK,eparam:{position:e+1,floorid:this.data.list.floorId}})},reportSubscribeResultExpo:function(){(0,s.ZwReportExpo)({pageId:i.PAGEID,eid:i.STATUS_EXPO,eparam:{floorid:this.data.list.floorId}})},reportSubscribeResultClick:function(t){var e=t.status;(0,s.ZwReportClick)({pageId:i.PAGEID,eid:i.STATUS_Click,eparam:{floorid:this.data.list.floorId,submsg_status:e}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/free_charge/components/jdc-marketing-calendar/skin1/index.js'});require("pages/marketing/free_charge/components/jdc-marketing-calendar/skin1/index.js");