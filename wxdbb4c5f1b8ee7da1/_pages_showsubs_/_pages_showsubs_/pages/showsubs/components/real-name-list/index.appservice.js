$gwx14_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_39 || [];
function gz$gwx14_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'limitInfo']],[[6],[[7],[3,'limitInfo']],[3,'needRealName']]])
Z([3,'real-name-list-wrapper'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isNeedIDCardCheck']]],[[2,'!'],[[7],[3,'isGameProject']]]])
Z([[7],[3,'realnameList']])
Z([3,'id'])
Z([3,'handleSelect'])
Z([a,[3,'item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'selected']],[1,' selected '],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'disabled']],[1,' disabled '],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'realnameList'])
Z([[6],[[7],[3,'item']],[3,'selected']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'selected']]])
Z([3,'item-content'])
Z([[6],[[7],[3,'item']],[3,'default']])
Z([[6],[[7],[3,'item']],[3,'unUsableReason']])
Z([[7],[3,'showSelectModal']])
Z([3,'closeModal'])
Z([3,'noop'])
Z([3,'popup-modal'])
Z(z[16])
Z([3,'popup-modal-content'])
Z([[7],[3,'confirmModalRealNameList']])
Z(z[4])
Z(z[5])
Z([a,z[6][1],z[6][2],z[6][3],z[6][4]])
Z(z[7])
Z([3,'confirmModalRealNameList'])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_39=true;
var x=['./pages/showsubs/components/real-name-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_39_1()
var cKM=_v()
_(r,cKM)
if(_oz(z,0,e,s,gg)){cKM.wxVkey=1
var oLM=_n('view')
var aNM=_n('view')
_rz(z,aNM,'class',1,e,s,gg)
var tOM=_v()
_(aNM,tOM)
if(_oz(z,2,e,s,gg)){tOM.wxVkey=1
}
var ePM=_v()
_(aNM,ePM)
var bQM=function(xSM,oRM,oTM,gg){
var cVM=_mz(z,'view',['bindtap',5,'class',1,'data-id',2,'data-list-type',3],[],xSM,oRM,gg)
var hWM=_v()
_(cVM,hWM)
if(_oz(z,9,xSM,oRM,gg)){hWM.wxVkey=1
}
var oXM=_v()
_(cVM,oXM)
if(_oz(z,10,xSM,oRM,gg)){oXM.wxVkey=1
}
var cYM=_n('view')
_rz(z,cYM,'class',11,xSM,oRM,gg)
var oZM=_v()
_(cYM,oZM)
if(_oz(z,12,xSM,oRM,gg)){oZM.wxVkey=1
}
var l1M=_v()
_(cYM,l1M)
if(_oz(z,13,xSM,oRM,gg)){l1M.wxVkey=1
}
oZM.wxXCkey=1
l1M.wxXCkey=1
_(cVM,cYM)
hWM.wxXCkey=1
oXM.wxXCkey=1
_(oTM,cVM)
return oTM
}
ePM.wxXCkey=2
_2z(z,3,bQM,e,s,gg,ePM,'item','index','id')
tOM.wxXCkey=1
_(oLM,aNM)
var lMM=_v()
_(oLM,lMM)
if(_oz(z,14,e,s,gg)){lMM.wxVkey=1
var a2M=_mz(z,'view',['bindtap',15,'catchtouchmove',1,'class',2],[],e,s,gg)
var t3M=_mz(z,'view',['catchtap',18,'class',1],[],e,s,gg)
var e4M=_v()
_(t3M,e4M)
var b5M=function(x7M,o6M,o8M,gg){
var c0M=_mz(z,'view',['bindtap',22,'class',1,'data-id',2,'data-list-type',3],[],x7M,o6M,gg)
var hAN=_v()
_(c0M,hAN)
if(_oz(z,26,x7M,o6M,gg)){hAN.wxVkey=1
}
var oBN=_v()
_(c0M,oBN)
if(_oz(z,27,x7M,o6M,gg)){oBN.wxVkey=1
}
var cCN=_n('view')
_rz(z,cCN,'class',28,x7M,o6M,gg)
var oDN=_v()
_(cCN,oDN)
if(_oz(z,29,x7M,o6M,gg)){oDN.wxVkey=1
}
var lEN=_v()
_(cCN,lEN)
if(_oz(z,30,x7M,o6M,gg)){lEN.wxVkey=1
}
oDN.wxXCkey=1
lEN.wxXCkey=1
_(c0M,cCN)
hAN.wxXCkey=1
oBN.wxXCkey=1
_(o8M,c0M)
return o8M
}
e4M.wxXCkey=2
_2z(z,20,b5M,e,s,gg,e4M,'item','index','id')
_(a2M,t3M)
_(lMM,a2M)
}
lMM.wxXCkey=1
_(cKM,oLM)
}
cKM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/components/real-name-list/index.wxml'] = [$gwx14_XC_39, './pages/showsubs/components/real-name-list/index.wxml'];else __wxAppCode__['pages/showsubs/components/real-name-list/index.wxml'] = $gwx14_XC_39( './pages/showsubs/components/real-name-list/index.wxml' );
	;__wxRoute = "pages/showsubs/components/real-name-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/components/real-name-list/index.js";define("pages/showsubs/components/real-name-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function r(n,i){try{var o=t[n](i),s=o.value}catch(e){return void a(e)}if(!o.done)return Promise.resolve(s).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(s)}("next")}))}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.unUsableReasonMap=void 0;var t,a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e},r=require("../../order/utils"),n=require("../../../../scripts/store"),i=(t=n)&&t.__esModule?t:{default:t},o=require("miniprogram-computed"),s=getApp(),u=exports.unUsableReasonMap={1:"未成年人需要人脸认证",2:"非身份证需要人脸认证",3:"中国护照不可用"};s.MovieComponent({behaviors:[o],externalClasses:[],properties:{fetchTicketType:{type:Object,value:null},ticketNumber:{type:Number,value:0},realNameQueryParams:{type:Object,value:null,observer:function(){this.fetchRealNameList()}},isGameProject:{type:Boolean,value:!1}},data:{realnameList:[],confirmModalRealNameList:[],limitInfo:null,popHeaderTitle:"实名制信息",showSelectModal:!1,showDeleteConfirm:!1},computed:{isNeedIDCardCheck:function(e){return!!e.fetchTicketType&&8===e.fetchTicketType.fetchType},needIdNumber:function(e){return e.limitInfo?Math.ceil(e.ticketNumber/e.limitInfo.maxBuyLimitPerId):0},disableSubmit:function(e){return 0===e.confirmModalRealNameList.filter((function(e){return e.selected})).length},playerRoleName:function(e){return e.isGameProject?"玩家":"观演人"}},watch:{needIdNumber:function(){this.processIdCheckTicket()}},pageLifetimes:{show:function(){this.fetchRealNameList()}},ready:function(){},methods:{processIdCheckTicket:function(){var e=this,t=this.data.realnameList.map((function(t){return e.data.isNeedIDCardCheck&&1!==t.idType&&(t.disabled=!0),t}));this.setData({realnameList:t})},fetchRealNameList:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var a,r,n,i,o,c,d,l,m;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.data.realNameQueryParams){e.next=2;break}return e.abrupt("return");case 2:return t.fetchRealNameLimit(),a=t.data.realNameQueryParams,r=a.projectId,n=a.showId,e.next=6,s.request().get("/myshow/ajax/tx/realName/allRealNameUserList").host("showApi").query({projectId:r,showId:n}).end().then((function(e){return e.body}));case 6:if(i=e.sent,o=i.code,c=i.data,d=i.msg,200===o){e.next=13;break}return wx.showToast({title:d,icon:"none",duration:3e3}),e.abrupt("return");case 13:l=t.data.realnameList.filter((function(e){return!e.disabled&&e.selected})).map((function(e){return e.id})),m=(c||[]).map((function(e){return e.disabled=0===e.status,e.unUsableReasonTxt=u[e.unUsableReason],t.data.isNeedIDCardCheck&&1!==e.idType&&(e.disabled=!0),e.idTypeName=e.idTypeName.length>4?e.idTypeName.slice(0,4)+"...":e.idTypeName,e.selected=!e.disabled&&l.includes(e.id),0===l.length&&e.default&&(e.selected=!0),e})),t.setData({realnameList:m,confirmModalRealNameList:m.slice()});case 16:case"end":return e.stop()}}),e,t)})))()},fetchRealNameLimit:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var a,r,n,i,o,u,c;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.data.realNameQueryParams){e.next=2;break}return e.abrupt("return");case 2:return a=t.data.realNameQueryParams,r=a.projectId,n=a.showId,i=a.tpId,e.next=5,s.request().get("/myshow/ajax/tx/realName/getRealNameLimit").host("showApi").query({tpId:i,performanceId:r,projectShowId:n}).end().then((function(e){return e.body}));case 5:o=e.sent,u=o.code,c=o.data,200===u&&t.setData({limitInfo:c}),t.triggerEvent("limit-check",{data:c,code:u});case 10:case"end":return e.stop()}}),e,t)})))()},getSelectedList:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var a,r;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=t.data.realnameList.filter((function(e){return e.selected})),t.data.needIdNumber===a.length){e.next=5;break}throw r="请提交"+t.data.needIdNumber+"位"+t.data.playerRoleName,wx.showToast({title:r,icon:"none",duration:3e3}),new Error(r);case 5:return e.abrupt("return",a);case 6:case"end":return e.stop()}}),e,t)})))()},handleSelect:function(e){var t=e.currentTarget.dataset||{},a=t.id,r=t.listType,n=this.data[r];if(n){var i=n.find((function(e){return e.id===a}));if(i){if(i.disabled)return void(i.unUsableReasonTxt?wx.showToast({title:i.unUsableReasonTxt+"，点击编辑",icon:"none",duration:3e3}):wx.showToast({title:"该项目暂不支持此证件类型~",icon:"none",duration:3e3}));var o=n.filter((function(e){return e.selected})).length;1===this.data.needIdNumber?(n.filter((function(e){return e!==i})).forEach((function(e){e.selected=!1})),i.selected=!i.selected):i.selected?i.selected=!1:o>=this.data.needIdNumber?wx.showToast({title:"1位"+this.data.playerRoleName+"可购买"+this.data.limitInfo.maxBuyLimitPerId+"张票, 已经选满了~",icon:"none",duration:3e3}):i.selected=!0,this.setData(function(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}({},r,n.slice()))}}},handleItemEditOrAdd:function(e){var t=e.currentTarget.dataset||{},a=t.id;if(t.operationType){var r=((this.limitInfo||{}).performanceId,a?this.data.confirmModalRealNameList.find((function(e){return e.id===a})):null);i.default.set("_realname_edit_info",r||null),s.goto("/pages/showsubs/general-info/realname?id="+(a||""))}},handleItemDelete:function(t){var a=this;return e(regeneratorRuntime.mark((function e(){var n,i,o,u,c,d,l;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=t.target.dataset||{},i=n.id,o=a.data.confirmModalRealNameList.find((function(e){return e.id===i}))){e.next=4;break}return e.abrupt("return");case 4:return e.next=6,(0,r.wx2promise)(wx.showModal,{title:"确定删除此用户？"});case 6:if(u=e.sent,u.confirm){e.next=10;break}return e.abrupt("return");case 10:return e.next=12,s.request().post("/myshow/ajax/tx/realName/deleteRealNameUser?id="+o.id).host("showApi").end().then((function(e){return e.body}));case 12:if(c=e.sent,d=c.code,l=c.msg,200===d){e.next=18;break}return wx.showToast({title:l,icon:"none",duration:3e3}),e.abrupt("return");case 18:a.fetchRealNameList();case 19:case"end":return e.stop()}}),e,a)})))()},onSubmit:function(){if(!this.disableSubmit){var e=this.data.confirmModalRealNameList.filter((function(e){return!e.disabled&&e.selected})).map((function(e){return e.id})),t=this.data.realnameList.map((function(t){return t.selected=e.includes(t.id),t}));this.setData({showSelectModal:!1,realnameList:t})}},closeModal:function(){this.setData({confirmModalRealNameList:[],showSelectModal:!1})},openModal:function(){var e=this.data.realnameList.map((function(e){return a({},e)}));this.setData({confirmModalRealNameList:e,showSelectModal:!0})},noop:function(e){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/components/real-name-list/index.js'});require("pages/showsubs/components/real-name-list/index.js");