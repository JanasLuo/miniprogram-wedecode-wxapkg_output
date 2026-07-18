$gwx66_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_8 || [];
function gz$gwx66_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'farm_game_one_btn'])
Z([[7],[3,'unSignText']])
Z([[7],[3,'signText']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_8=true;
var x=['./pages/marketing/dd_farm/sign_page/components/gameOne/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_8_1()
var oBB=_v()
_(r,oBB)
if(_oz(z,0,e,s,gg)){oBB.wxVkey=1
var lCB=_n('view')
_rz(z,lCB,'class',1,e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,2,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,3,e,s,gg)){tEB.wxVkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
_(oBB,lCB)
}
oBB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/components/gameOne/index.wxml'] = [$gwx66_XC_8, './pages/marketing/dd_farm/sign_page/components/gameOne/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/components/gameOne/index.wxml'] = $gwx66_XC_8( './pages/marketing/dd_farm/sign_page/components/gameOne/index.wxml' );
	;__wxRoute = "pages/marketing/dd_farm/sign_page/components/gameOne/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/dd_farm/sign_page/components/gameOne/index.js";define("pages/marketing/dd_farm/sign_page/components/gameOne/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},e=require("../../../../../../bases/component"),i=require("../../../../../../common/fe_report/drasdk"),a=function(t){return t&&t.__esModule?t:{default:t}}(require("../../common/behavior")),n=require("../../common/enum"),r=getApp();new e.JDComponent({behaviors:[a.default],data:{farmSignStatusEnum:n.FarmSignStatusEnum,farmRewardStatusEnum:n.FarmRewardStatusEnum,isShow:!1,listPadding:"0rpx",lastFarmSignDailyList:[],scheduleText:"",unSignText:"",signText:"",schedule:"100%",completeTodaySign:!1},lifetimes:{ready:function(){},detached:function(){}},methods:{selfInit:function(){var e=this.data,a=e.mainData,r=e.farmSignStatusEnum,s=e.completeTodaySign,g={isShow:!1,listPadding:"0rpx",lastFarmSignDailyList:[],scheduleText:"",unSignText:"",signText:"",schedule:"100%",completeTodaySign:!1};try{if((0,i.draCustomInitReport)({opId:3}),!this.behaviorCheckMainData(a))throw Error("参数解析异常");if(g.isShow=!0,a.farmSignDailyList.length<6?g.listPadding="0rpx 63rpx":6===a.farmSignDailyList.length?g.listPadding="0rpx 38rpx":g.listPadding="0rpx",g.lastFarmSignDailyList=a.farmSignDailyList.slice(0,-1),a.currentSignStatus==r.UnSign)a.currentSignDay===a.signDays?(g.unSignText="领取已收集的水滴",g.scheduleText="您已集齐"+(a.collectAwardNum||0)+"g水滴，快去领取吧"):(g.unSignText="签到收集水滴",g.scheduleText="第"+a.signDays+"天领集齐的"+(a.totalAwardNum||0)+"g水滴，中断会清空进度哦");else if(a.currentSignDay===a.signDays){var o=a.farmSignDailyList[a.signDays-1].rewardStatus;o===n.FarmRewardStatusEnum.Fail?g.signText="已抢光，来晚了哦":o===n.FarmRewardStatusEnum.Going?g.signText="发放中，明天继续哦":g.signText="已领取，明天继续哦",g.scheduleText="明天可开启新的签到奖品哦~"}else a.signDays-a.currentSignDay==1?(g.signText="记得明天来领哦",g.scheduleText="您已集齐"+(a.collectAwardNum||0)+"g水滴，明天就能领取啦~"):(g.signText="已签"+a.currentSignDay+"天，明天继续",g.scheduleText="第"+a.signDays+"天领集齐的"+(a.totalAwardNum||0)+"g水滴，中断会清空进度哦");var l=1/(g.lastFarmSignDailyList.length-1)*(a.currentSignStatus+a.currentSignDay-1)*100;l=l>100?100:l,g.schedule=l<100?100-l+"%":"50rpx",s&&(this.collection(),g.completeTodaySign=!1)}catch(e){g.isShow=!1;var u={scene:1,itemId:a.itemId,signDays:a.signDays,currentSignDay:a.currentSignDay,farmSignDailyList:a.farmSignDailyList?a.farmSignDailyList.length:"-1",message:e&&e.message};(0,i.draCustomErrorReport)(t({opId:3},u))}this.behaviorInitReport(),this.setData(g)},selfSignSuccessCallback:function(){this.setData({completeTodaySign:!0})},collection:function(){try{var t=this,e=t.data.mainData;wx.createSelectorQuery().in(t).select(".farm_game_one_list_item"+e.currentSignDay).boundingClientRect(function(t){t&&(console.log("这里啊",t),r.event.emit("dd_farm_sign_page_game_one_animation",{x:t.left,width:t.width,y:t.top,height:t.height}))}).exec()}catch(t){(0,i.draCustomErrorReport)({opId:3,message:"动画执行异常"}),console.log("动画执行异常")}}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/dd_farm/sign_page/components/gameOne/index.js'});require("pages/marketing/dd_farm/sign_page/components/gameOne/index.js");