$gwx14_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_86 || [];
function gz$gwx14_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_86_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showComponent']])
Z([[7],[3,'showModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_86=true;
var x=['./pages/showsubs/order/components/feedback-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_86_1()
var hE5=_v()
_(r,hE5)
if(_oz(z,0,e,s,gg)){hE5.wxVkey=1
var oF5=_v()
_(hE5,oF5)
if(_oz(z,1,e,s,gg)){oF5.wxVkey=1
}
oF5.wxXCkey=1
}
hE5.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/order/components/feedback-card/index.wxml'] = [$gwx14_XC_86, './pages/showsubs/order/components/feedback-card/index.wxml'];else __wxAppCode__['pages/showsubs/order/components/feedback-card/index.wxml'] = $gwx14_XC_86( './pages/showsubs/order/components/feedback-card/index.wxml' );
	;__wxRoute = "pages/showsubs/order/components/feedback-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/order/components/feedback-card/index.js";define("pages/showsubs/order/components/feedback-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function e(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,r){return function n(a,i){try{var s=e[a](i),o=s.value}catch(t){return void r(t)}if(!s.done)return Promise.resolve(o).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(o)}("next")}))}}var r=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(t[n]=r[n])}return t},n=t(require("../../../../../scripts/show/activity")),a=t(require("../../../../../scripts/utils")),i=require("../../../../../config/show/showConfig"),s=require("miniprogram-computed"),o=getApp();o.MovieComponent({behaviors:[s],properties:{userMessageList:{type:Array,observer:function(){this.checkActivity()}},orderStatus:{type:Number},myOrderId:{type:Number}},data:{showComponent:!1,showModal:!1,activitDetail:null,boxImg:{1:"https://obj.pipi.cn/festatic/common/image/266e8c6d66c45d1296fb633e8ad47e92.png",2:"https://obj.pipi.cn/festatic/common/image/2d9c5732f19b3a8ac7d16841a4b51970.png",3:"https://obj.pipi.cn/festatic/common/image/29a4b14bc369f1d1659ef134e3b126cb.png"}},computed:{latestTime:function(t){return t.activitDetail?a.default.formatDate(new Date(t.activitDetail.baordMessageEndTime),"yyyy年MM月dd日 hh:mm"):""},isAllSubmit:function(t){return!!t.activitDetail&&3===t.activitDetail.status}},attached:function(){this.checkActivity()},methods:{handleClick:function(){var t=this;return e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.checkActivity();case 2:if(e.sent){e.next=5;break}return e.abrupt("return");case 5:t.gotoDetail();case 6:case"end":return e.stop()}}),e,t)})))()},toggleModal:function(){this.setData({showModal:!this.data.showModal})},gotoDetail:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var r,a,s,o,c;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.setData({showModal:!1}),r=t.data.isAllSubmit,a=[],s=!1,!r){e.next=11;break}return e.next=7,t.fetchSaveActivity();case 7:a=e.sent,s=!0,e.next=14;break;case 11:return e.next=13,t.getActivityList();case 13:a=e.sent;case 14:if(a){e.next=16;break}return e.abrupt("return");case 16:o=encodeURIComponent(JSON.stringify({activitEndTime:t.data.latestTime,list:a,submited:s})),c=(0,i.getH5Domain)()+"/app/myshow/index.html#/ticket-message?activityData="+o+"&pre_login",n.default.jumpPageOrWeb(c);case 19:case"end":return e.stop()}}),e,t)})))()},checkActivity:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var r,n,a,i,s,c,u,d;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,(r=t.data.userMessageList)&&0!==r.length){e.next=4;break}return e.abrupt("return");case 4:return n=[],a=[],r.forEach((function(t){var e=t.projectTicketId,r=t.orderTicketId;n.includes(e)||n.push(e),a.push(r)})),e.next=9,o.request().post("/myshow/ajax/tx/boardmessage/queryActivityShow").host("showApi").config("loading",1).header("content-type","application/json").send({projectTicketIdList:n,orderTicketIdList:a}).end().then((function(t){return t.body}));case 9:if(i=e.sent,s=i.code,c=i.data,u=i.msg,200===s){e.next=16;break}return wx.showToast({title:u,icon:"none"}),e.abrupt("return");case 16:if(c){e.next=18;break}return e.abrupt("return");case 18:if(!(1===c.status&&[4,5].includes(t.data.orderStatus)||[2,3].includes(c.status))){e.next=23;break}return t.setData({activitDetail:c,showComponent:!0}),d=!o.get(""+t.data.myOrderId),1===c.status&&d&&(o.set(""+t.data.myOrderId,!0,{expires:2592e3}),t.setData({showModal:!0})),e.abrupt("return",2!==c.status);case 23:return t.setData({showComponent:!1}),e.abrupt("return",!1);case 27:return e.prev=27,e.t0=e.catch(0),e.abrupt("return",!1);case 30:case"end":return e.stop()}}),e,t,[[0,27]])})))()},getActivityList:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var n,a,i,s,c,u;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.data.userMessageList,a=[],n.forEach((function(t){var e=t.projectTicketId;a.includes(e)||a.push(e)})),e.next=5,o.request().post("/myshow/ajax/tx/boardmessage/queryActivityTicket").host("showApi").header("content-type","application/json").send({projectTicketIdList:a}).end().then((function(t){return t.body}));case 5:if(i=e.sent,s=i.code,c=i.data,u=i.msg,200===s){e.next=12;break}return wx.showToast({title:u,icon:"none"}),e.abrupt("return");case 12:if(c&&0!==c.length){e.next=14;break}return e.abrupt("return");case 14:return e.abrupt("return",n.map((function(t){var e=c.find((function(e){return e.projectTicketId===t.projectTicketId}));return e?r({},t,{boardMessageActivityId:e.boardMessageActivityId}):null})).filter((function(t){return!!t})));case 15:case"end":return e.stop()}}),e,t)})))()},fetchSaveActivity:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var n,a,i,s,c,u;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.data.userMessageList,a=n.map((function(t){return t.orderTicketId})),e.next=4,o.request().post("/myshow/ajax/tx/boardmessage/queryUser").host("showApi").config("loading",1).header("content-type","application/json").send({orderTicketIdList:a}).end().then((function(t){return t.body}));case 4:if(i=e.sent,s=i.code,c=i.data,u=i.msg,200===s){e.next=11;break}return wx.showToast({title:u,icon:"none"}),e.abrupt("return");case 11:if(c&&0!==c.length){e.next=13;break}return e.abrupt("return");case 13:return e.abrupt("return",c.map((function(t){var e=n.find((function(e){return e.orderTicketId===t.orderTicketId}));return e?r({},t,{seatName:e.seatName}):null})).filter((function(t){return!!t})));case 14:case"end":return e.stop()}}),e,t)})))()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/order/components/feedback-card/index.js'});require("pages/showsubs/order/components/feedback-card/index.js");