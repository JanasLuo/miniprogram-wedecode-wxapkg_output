$gwx38_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_51 || [];
function gz$gwx38_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'task-bar'])
Z([a,[3,'top: '],[[7],[3,'totalHeight']],[3,'px;']])
Z([[7],[3,'hasComplete']])
Z([3,'close'])
Z(z[4])
Z([3,'close-icon'])
Z([3,'https://p1.meituan.net/dpgroup/19eb7f8ceab7cb4890a890c92bbcfaac450.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_51=true;
var x=['./youxuan/9f97.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_51_1()
var fU1=_v()
_(r,fU1)
if(_oz(z,0,e,s,gg)){fU1.wxVkey=1
var cV1=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var hW1=_v()
_(cV1,hW1)
if(_oz(z,3,e,s,gg)){hW1.wxVkey=1
var oX1=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var cY1=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(oX1,cY1)
_(hW1,oX1)
}
else{hW1.wxVkey=2
}
hW1.wxXCkey=1
hW1.wxXCkey=3
_(fU1,cV1)
}
fU1.wxXCkey=1
fU1.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan/9f97.wxml'] = [$gwx38_XC_51, './youxuan/9f97.wxml'];else __wxAppCode__['youxuan/9f97.wxml'] = $gwx38_XC_51( './youxuan/9f97.wxml' );
	;__wxRoute = "youxuan/9f97";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan/9f97.js";define("youxuan/9f97.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../@babel/runtime/helpers/Arrayincludes");var t=require("./7ef8.js").getApp,e=require("./7ef8.js").Component,a=require("./7ad3.js"),i=require("./1838.js"),s=i(require("./9af8.js")),o=i(require("./8e21.js")),n=require("./009f.js"),r=require("./76a9.js"),u=require("./b8a1.js")(e),c="test"===t().$env.getEnv()?"https://mf.travel.test.meituan.com/topcube/api/toc/task":"https://cube.meituan.com/topcube/api/toc/task",d=function(t,e){return(0,n.post)({url:t,setting:{domain:c,dataFilter:!1},body:e})},p=function(t){return d("/startUserTask",t)};u({properties:{marginTop:{type:Number,value:0}},data:{time:20,hasComplete:!1,hasAward:!1,totalHeight:64,show:!1,taskGroupKey:"",taskKey:"",taskType:"",awardCount:""},lifetimes:{created:function(){this.pureData={isShow:!0,isCube:!1}},ready:function(){this.init()},detached:function(){clearTimeout(this.pureData.timeoutIdCountDown)}},pageLifetimes:{show:function(){this.pureData&&(this.pureData.isShow=!0)},hide:function(){this.pureData&&(this.pureData.isShow=!1)}},methods:{init:function(){var e=t().getOriginApp();if(!1===this.data.show&&e.pointCenterTaskInfo){var a=e.pointCenterTaskInfo,i=a.taskIdKey,s=a.taskRuleIdKey;if(i&&s){this.pureData=(0,o.default)({},this.pureData,e.pointCenterTaskInfo,{isCube:!0});try{this.pureData.ruleConfig=JSON.parse(this.pureData.ruleConfig)}catch(t){}delete e.pointCenterTaskInfo,this.startUserTask()}}},getNavBarHeight:function(){var t=this;r.getSystemInfo({success:function(e){void 0===e&&(e={});var a=e.system||"",i=(e.statusBarHeight||20)+(a.includes("iOS")?44:48)+Number(t.data.marginTop);t.setData({totalHeight:i})}})},startUserTask:function(){var e=this;return(0,s.default)(a.mark((function i(){var s;return a.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return s=t().getOriginApp(),a.next=3,t().$jsGuardPromise;case 3:a.sent.finger.g((function(t){var a=s.globalData,i=a.appid,o=a.uuid,n=a.openId,u=a.userId,c=a.token,d=a.cityId,h=a.openIdCipher,l=e.pureData,f=l.taskIdKey,k=l.taskRuleIdKey,m=l.number,g=l.ruleConfig,I=e.pureData.cyptJS,y=I.base64.stringify(I.utf8.parse(JSON.stringify({userid:u,uuid:o,ip:"",partner:0,platform:13,appletsFingerprint:t,wechatFingerprint:t,wxRiskLevel:JSON.stringify({appid:i,openid:n,mchid:"1399386702"}),expoId:h,openid:n})));e.pureData.riskForm=y,p({userId:u,userType:"MEI_TUAN",uuid:o,cityId:d,taskIdKey:f,taskRuleIdKey:k,cubePageId:0,riskForm:y,sourceType:"MEI_TUAN",mini_program_token:c}).then((function(t){var a=t.data;if(0===a.code){var i={show:!0,awardCount:m+"金币"};g&&!isNaN(g.staySeconds)&&(i.time=Number(g.staySeconds)),e.getNavBarHeight(),e.setData(i),e.countDown(),e.pureData.taskNo=a.taskNo,e.pureData.actionNo=a.actionNo,e.pureData.taskRuleNo=a.taskRuleNo}else r.showToast({title:a.msg,icon:"none",duration:2e3}),e.close()})).catch((function(){e.close(),r.showToast({title:"任务开始失败",icon:"none",duration:2e3})}))}));case 6:case"end":return a.stop()}}),i)})))()},updateUserTask:function(){var e=this,a=t().getOriginApp().globalData,i=a.uuid,s=a.userId,o=a.token,n=a.cityId;if(o){if(this.pureData.isCube){var u=this.pureData;(function(t){return d("/updateUserTask",t)})({userId:s,userType:"MEI_TUAN",uuid:i,cityId:n,taskIdKey:u.taskIdKey,taskRuleIdKey:u.taskRuleIdKey,taskNo:u.taskNo,taskRuleNo:u.taskRuleNo,actionNo:u.actionNo,cubePageId:0,riskForm:u.riskForm,sourceType:"MEI_TUAN",mini_program_token:o}).then((function(t){0===t.data.code?e.setData({hasComplete:!0}):(r.showToast({title:t.data.msg,icon:"none",duration:2e3}),e.close())})).catch((function(){e.close(),r.showToast({title:"任务完成失败",icon:"none",duration:2e3})}))}}else r.showToast({title:"请先登录",icon:"none",duration:2e3})},getAward:function(){var e=this,a=t().getOriginApp().globalData,i=a.uuid,s=a.userId,o=a.token,n=a.cityId;if(this.pureData.isCube){var u=this.pureData,c=u.taskIdKey,p=u.taskNo;(function(t){return d("/sendTaskPrize",t)})({userId:s,userType:"MEI_TUAN",uuid:i,cityId:n,taskIdKey:c,taskRuleIdKey:u.taskRuleIdKey,taskNo:p,taskRuleNo:u.taskRuleNo,cubePageId:0,riskForm:u.riskForm,mini_program_token:o}).then((function(t){0===t.data.code?(e.setData({hasAward:!0}),r.showToast({title:"领取成功",icon:"none",duration:2e3})):r.showToast({title:t.data.msg||"领取失败",icon:"none",duration:2e3})})).catch((function(){r.showToast({title:"领取失败",icon:"none",duration:2e3})}))}},countDown:function(){var t=this;this.pureData.timeoutIdCountDown=setTimeout((function(){0===t.data.time?t.updateUserTask():(t.pureData.isShow&&t.setData({time:t.data.time-1}),t.countDown())}),1e3)},backToTaskCenter:function(){r.switchTab({useAppRoute:!0,url:"/index/pages/daily-earn-coins/index",fail:function(){r.navigateBack()}}),this.close()},close:function(){this.setData({show:!1})}}});
},{isPage:false,isComponent:true,currentFile:'youxuan/9f97.js'});require("youxuan/9f97.js");