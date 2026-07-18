$gwx14_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_10 || [];
function gz$gwx14_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[2,'!'],[[7],[3,'isErr']]]])
Z([3,'group-list'])
Z([a,[3,'background-color:'],[[2,'||'],[[7],[3,'backgroundColor']],[1,'#D22E49']]])
Z([3,'goToLogin'])
Z([3,'login-button-class r160'])
Z([[7],[3,'isLogin']])
Z([[2,'&&'],[[7],[3,'showList']],[[2,'>'],[[6],[[7],[3,'showList']],[3,'length']],[1,0]]])
Z([3,'group-list-show-container'])
Z([3,'index'])
Z([[7],[3,'showList']])
Z(z[8])
Z([3,'onTapNavi'])
Z([3,'show'])
Z([a,[3,'/pages/showsubs/activity/group/detail/index?projectId\x3d'],[[6],[[7],[3,'item']],[3,'projectId']],[3,'\x26activityId\x3d'],[[6],[[7],[3,'item']],[3,'activityID']],[3,'\x26from\x3dpintuan']])
Z([[7],[3,'val_bid']])
Z([a,[3,'{ index: '],[[2,'+'],[[7],[3,'index']],[1,1]],[3,', id: '],z[13][2],[3,', activityId: '],z[13][4],[3,' }']])
Z([3,'none'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'minDiscount']])
Z([[6],[[7],[3,'item']],[3,'minTicketPrice']])
Z([[6],[[7],[3,'item']],[3,'groupNum']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'activityStatus']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'activityStatus']],[1,1]])
Z([[6],[[7],[3,'paging']],[3,'hasMore']])
Z([3,'closeRules'])
Z([[7],[3,'activityRules']])
Z([[7],[3,'showRuleModal']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[7],[3,'isErr']]],[[2,'==='],[[7],[3,'errType']],[1,'network']]])
Z([3,'reload'])
Z([3,'点击刷新'])
Z([1,true])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[7],[3,'isErr']]],[[2,'==='],[[7],[3,'errType']],[1,'server']]])
Z([3,'stand'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[7],[3,'isErr']]],[[2,'==='],[[7],[3,'errType']],[1,'unknown']]])
Z(z[32])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_10=true;
var x=['./pages/showsubs/activity/group/list/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_10_1()
var cGC=e_[x[0]].j
var oHC=_v()
_(r,oHC)
if(_oz(z,0,e,s,gg)){oHC.wxVkey=1
var eLC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oNC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',3,'class',1,'isLogin',2],[],e,s,gg)
_(eLC,oNC)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,6,e,s,gg)){bMC.wxVkey=1
var xOC=_n('view')
_rz(z,xOC,'class',7,e,s,gg)
var fQC=_v()
_(xOC,fQC)
var cRC=function(oTC,hSC,cUC,gg){
var lWC=_mz(z,'navigator',['catchtap',11,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'hoverClass',5],[],oTC,hSC,gg)
var aXC=_n('card')
_rz(z,aXC,'cardInfo',17,oTC,hSC,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,18,oTC,hSC,gg)){tYC.wxVkey=1
}
var eZC=_v()
_(aXC,eZC)
if(_oz(z,19,oTC,hSC,gg)){eZC.wxVkey=1
}
var b1C=_v()
_(aXC,b1C)
if(_oz(z,20,oTC,hSC,gg)){b1C.wxVkey=1
}
var o2C=_v()
_(aXC,o2C)
if(_oz(z,21,oTC,hSC,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(aXC,x3C)
if(_oz(z,22,oTC,hSC,gg)){x3C.wxVkey=1
}
tYC.wxXCkey=1
eZC.wxXCkey=1
b1C.wxXCkey=1
o2C.wxXCkey=1
x3C.wxXCkey=1
_(lWC,aXC)
_(cUC,lWC)
return cUC
}
fQC.wxXCkey=4
_2z(z,9,cRC,e,s,gg,fQC,'item','index','index')
var oPC=_v()
_(xOC,oPC)
if(_oz(z,23,e,s,gg)){oPC.wxVkey=1
}
oPC.wxXCkey=1
_(bMC,xOC)
}
var o4C=_mz(z,'rules',['bind:closeModal',24,'rule',1,'show',2],[],e,s,gg)
_(eLC,o4C)
bMC.wxXCkey=1
bMC.wxXCkey=3
_(oHC,eLC)
}
var lIC=_v()
_(r,lIC)
if(_oz(z,27,e,s,gg)){lIC.wxVkey=1
var f5C=_mz(z,'err-page',['bind:buttonTap',28,'btnText',1,'showBtn',2],[],e,s,gg)
_(lIC,f5C)
}
var aJC=_v()
_(r,aJC)
if(_oz(z,31,e,s,gg)){aJC.wxVkey=1
var c6C=_n('err-page')
_rz(z,c6C,'imgUrl',32,e,s,gg)
_(aJC,c6C)
}
var tKC=_v()
_(r,tKC)
if(_oz(z,33,e,s,gg)){tKC.wxVkey=1
var h7C=_n('err-page')
_rz(z,h7C,'imgUrl',34,e,s,gg)
_(tKC,h7C)
}
_ic(x[1],e_,x[0],e,s,r,gg);
oHC.wxXCkey=1
oHC.wxXCkey=3
lIC.wxXCkey=1
lIC.wxXCkey=3
aJC.wxXCkey=1
aJC.wxXCkey=3
tKC.wxXCkey=1
tKC.wxXCkey=3
cGC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/activity/group/list/index.wxml'] = [$gwx14_XC_10, './pages/showsubs/activity/group/list/index.wxml'];else __wxAppCode__['pages/showsubs/activity/group/list/index.wxml'] = $gwx14_XC_10( './pages/showsubs/activity/group/list/index.wxml' );
	;__wxRoute = "pages/showsubs/activity/group/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/activity/group/list/index.js";define("pages/showsubs/activity/group/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(o,a){try{var i=t[o](a),s=i.value}catch(e){return void r(e)}if(!i.done)return Promise.resolve(s).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(s)}("next")}))}}var t=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var r=[],n=!0,o=!1,a=void 0;try{for(var i,s=e[Symbol.iterator]();!(n=(i=s.next()).done)&&(r.push(i.value),!t||r.length!==t);n=!0);}catch(e){o=!0,a=e}finally{try{!n&&s.return&&s.return()}finally{if(o)throw a}}return r}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},r=getApp(),n="https://wx.maoyan.com/maoyansh/myshow/ajax",o={options:{multipleSlots:!0},val_cid:"c_movie_2naovtiu",data:{headerImg:"",backgroundColor:"",showList:[],paging:{pageNo:1},activityRules:"",showRuleModal:!1,pixelRatio:2,isLoading:!0,errType:"noError",isErr:!1,val_bid:"b_movie_z81e7h0h_mc"},onLoad:function(r){var n=this;return e(regeneratorRuntime.mark((function e(){var o,a,i,s,c,u,l,d,h,p,g,f;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,require.async("../../show/detail/scripts/error").then((function(e){Object.assign(n,e)}));case 2:return n.setData({options:r,isLoading:!0}),wx.showLoading({title:"加载中"}),e.prev=4,e.next=7,Promise.all([n.getActivityProjectList(),n.getActivityOptions()]);case 7:o=e.sent,a=t(o,2),i=a[0],s=a[1],c=s.activityRules,u=s.channelHeadImg,l=s.backgroundColor,d=s.activityRuleLabel,h=s.myAssembleLabel,n.setData({showList:i,activityRules:c,channelHeadImg:u,backgroundColor:l,activityRuleLabel:d,myAssembleLabel:h,isErr:!1}),e.next=21;break;case 15:e.prev=15,e.t0=e.catch(4),p="unknown",-1!==e.t0.message.indexOf("server")&&(p="server"),-1!==e.t0.message.indexOf("request:fail")&&(p="network"),n.setData({isErr:!0,errType:p});case 21:return e.prev=21,g=n,f=n.data.errType,n.setData({isLoading:!1},(function(){var e=void 0;"unknown"===f&&(e="loadUnknownError"),"server"===f&&(e="loadUnknownError"),"network"===f&&(e="loadNetworkError"),"noError"===f&&(e="noError"),wx.hideLoading(),g.errorHandler(e)})),e.finish(21);case 26:case"end":return e.stop()}}),e,n,[[4,15,21,26]])})))()},getActivityProjectList:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var o;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.request().post(n+"/assemble/projectList").header("content-type","application/json").query({cityId:r.$location.city?r.$location.city.id:0,sellChannel:7}).send({pageNo:t.data.paging.pageNo}).end().then((function(e){return e.body})).then((function(e){if(200===e.code&&e.data)return t.setData({pixelRatio:r.$systemInfo.pixelRatio||2,paging:e.paging}),e.data;throw new Error("server error")})).catch((function(e){throw t.setData({isLoading:!1}),e}));case 2:return o=e.sent,e.abrupt("return",o);case 4:case"end":return e.stop()}}),e,t)})))()},getActivityOptions:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var o;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.request().get(n+"/assemble/rule").header("content-type","application/json").query({sellChannel:7}).end().then((function(e){return e.body})).then((function(e){if(200===e.code&&e.data)return e.data;throw new Error("server error")})).catch((function(e){throw e}));case 2:return o=e.sent,e.abrupt("return",o);case 4:case"end":return e.stop()}}),e,t)})))()},onReachBottom:function(){this.data.paging.hasMore&&this.getNextPage()},getNextPage:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var r,n;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.data.paging.pageNo++,e.next=3,t.getActivityProjectList();case 3:r=e.sent,[],n=t.data.showList.concat(r),t.setData({showList:n});case 7:case"end":return e.stop()}}),e,t)})))()},loginRefresh:function(e){"silentLogin"!==e&&this.data.isLogin&&this.jumpOrderList()},noLoginModal:!0,jumpOrderList:function(){this.onOrderClick(),r.goto("/pages/showsubs/user/order-list?orderType=3")},showRules:function(){this.onRuleClick(),this.setData({showRuleModal:!0})},closeRules:function(){this.setData({showRuleModal:!1})},reload:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var r;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.data.options,e.next=3,t.onLoad(r);case 3:case"end":return e.stop()}}),e,t)})))()},onShareAppMessage:function(){return{title:"这些演出可以拼团去看！",path:"pages/showsubs/activity/group/list/index",imageUrl:""}},statsHandler:function(e,t){var r=this,n={onOrderClick:function(){r.stats("b_movie_77q21xhg_mc")},onRuleClick:function(){r.stats("b_movie_iiugnrec_mc")}}[e];if(n)try{n(t)}catch(e){console.log("e",e)}},onOrderClick:function(){this.statsHandler("onOrderClick")},onRuleClick:function(){this.statsHandler("onRuleClick")}};r.MoviePage(o)}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/activity/group/list/index.js'});require("pages/showsubs/activity/group/list/index.js");