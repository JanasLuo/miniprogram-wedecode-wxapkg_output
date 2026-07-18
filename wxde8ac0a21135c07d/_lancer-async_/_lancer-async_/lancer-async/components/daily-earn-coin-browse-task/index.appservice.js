$gwx14_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_19 || [];
function gz$gwx14_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_19=true;
var x=['./lancer-async/components/daily-earn-coin-browse-task/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_19_1()
var fSH=_v()
_(r,fSH)
if(_oz(z,0,e,s,gg)){fSH.wxVkey=1
}
fSH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/daily-earn-coin-browse-task/index.wxml'] = [$gwx14_XC_19, './lancer-async/components/daily-earn-coin-browse-task/index.wxml'];else __wxAppCode__['lancer-async/components/daily-earn-coin-browse-task/index.wxml'] = $gwx14_XC_19( './lancer-async/components/daily-earn-coin-browse-task/index.wxml' );
	;__wxRoute = "lancer-async/components/daily-earn-coin-browse-task/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/daily-earn-coin-browse-task/index.js";define("lancer-async/components/daily-earn-coin-browse-task/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),s=require("../../../npm/@mtfe/wx-rc-finger/dist/finger.js"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,i={base64:require("../../../npm/crypto-js/enc-base64.js"),utf8:require("../../../npm/crypto-js/enc-utf8.js")},r=getApp();Component({properties:{marginTop:{type:Number,value:0},lancer:{type:Object}},data:{staySeconds:20,hasComplete:!1,hasAward:!1,totalHeight:64,show:!1,awardCount:""},attached:function(){r.login(),this.pureData={isShow:!0,taskIdKey:"",taskRuleIdKey:"",riskForm:"",awardCount:0,ruleConfig:{staySeconds:20}}},detached:function(){clearTimeout(this.pureData.timeoutIdCountDown)},pageLifetimes:{show:function(){this.pureData.isShow=!0},hide:function(){this.pureData.isShow=!1}},ready:function(){var e=r.pointCenterTaskInfo||{},a=e.taskIdKey,s=e.taskRuleIdKey;if(a&&s){this.pureData=t(t({},this.pureData),r.pointCenterTaskInfo);try{this.pureData.ruleConfig=JSON.parse(this.pureData.ruleConfig)}catch(t){}delete r.pointCenterTaskInfo,this.getBaseURL(),this.init()}},methods:{getBaseURL:function(){var t=e.apiSDK&&e.apiSDK.config&&"test"===e.apiSDK.config.env;this.baseUrl=t?"https://mf.travel.test.meituan.com":"https://cube.meituan.com"},init:function(){this.getNavBarHeight(),this.getUserTask()},getNavBarHeight:function(){var t=this;a.getSystemInfo({success:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=e.system||"",s=e.statusBarHeight;void 0===s&&(s=20);var o=a.includes("iOS"),i=o?44:48,r=Number(t.data.marginTop),n=s+i+r;t.setData({totalHeight:n})}})},getUserTask:function(){var e=this,a=r.globalData,s=a.uuid,i=a.token,n=a.userId,u=a.cityId,d=this.pureData.taskIdKey;o.request({url:"".concat(this.baseUrl).concat("/topcube/api/toc/task/getUserTasks"),data:{uuid:s,cityId:u,userId:n,inviter:"",inviterTaskIdKey:"",userType:"MEI_TUAN",sourceType:"MEI_TUAN",taskIdKeys:[d],mini_program_token:i},method:"POST",header:{"content-type":"application/json"},useSign:!0,success:function(a){if(a&&a.data&&200===a.statusCode){var s=a.data,o=s.code,i=s.data;if(0===o&&i&&i.length>0){var r=i[0].taskRuleVos;if(r&&r.length>0){for(var n=!1,u=0;u<r.length;u++){var d=r[u];if(["INIT","GOING"].includes(d.status)){d.ruleConfig&&(d.ruleConfig=JSON.parse(d.ruleConfig));var c=d.number,p=d.taskRuleIdKey,h=d.ruleConfig;if(p){n=!0,e.pureData=t(t({},e.pureData),{},{number:c,taskRuleIdKey:p,ruleConfig:h});break}}}n&&e.startUserTask()}}}},fail:function(){e.showToastMethod("任务开始失败")}})},startUserTask:function(){var e=this;s.g((function(a){var s=r.globalData,i=s.uuid,n=s.appid,u=s.token,d=s.userId,c=s.cityId,p=s.openId,h=s.openIdCipher,l=e.pureData,f=l.number,k=l.ruleConfig,g=l.taskIdKey,m=l.taskRuleIdKey,I=e.toBase64(JSON.stringify({uuid:i,ip:"",partner:0,platform:13,userid:d,openid:p,expoId:h,appletsFingerprint:a,wechatFingerprint:a,wxRiskLevel:JSON.stringify({appid:n,openid:p,mchid:"1399386702"})}));e.pureData.riskForm=I,o.request({url:"".concat(e.baseUrl).concat("/topcube/api/toc/task/startUserTask"),method:"POST",data:{userId:d,uuid:i,cityId:c,riskForm:I,taskIdKey:g,taskRuleIdKey:m,cubePageId:0,userType:"MEI_TUAN",sourceType:"MEI_TUAN",mini_program_token:u},useSign:!0,success:function(a){if(a&&200===a.statusCode&&a.data){var s=a.data,o=s.code,i=s.taskNo,r=s.actionNo,n=s.taskRuleNo,u=s.msg;if(0===o){var d=20;k&&!isNaN(k.staySeconds)&&(d=Number(k.staySeconds)),e.pureData=t(t({},e.pureData),{},{taskNo:i,actionNo:r,taskRuleNo:n}),e.setData({show:!0,staySeconds:d,awardCount:"".concat(f,"金币")},(function(){e.countDown()}))}else e.showToastMethod(u||"任务开始失败")}else e.showToastMethod("任务开始失败")},fail:function(){e.showToastMethod("任务开始失败")}})}))},updateUserTask:function(){var t=this,e=r.globalData,a=e.uuid,s=e.token,i=e.userId,n=e.cityId;if(s){var u=this.pureData,d=u.taskNo,c=u.actionNo,p=u.riskForm,h=u.taskIdKey,l=u.taskRuleNo,f=u.taskRuleIdKey;o.request({url:"".concat(this.baseUrl).concat("/topcube/api/toc/task/updateUserTask"),method:"POST",data:{uuid:a,userId:i,cityId:n,taskNo:d,actionNo:c,riskForm:p,taskIdKey:h,taskRuleNo:l,taskRuleIdKey:f,cubePageId:0,userType:"MEI_TUAN",sourceType:"MEI_TUAN",mini_program_token:s},useSign:!0,success:function(e){if(e&&200===e.statusCode&&e.data){var a=e.data,s=a.code,o=a.msg;0===s?t.setData({hasComplete:!0},(function(){t.getAward()})):t.showToastMethod(o||"任务完成失败")}else t.showToastMethod("任务完成失败")},fail:function(){t.showToastMethod("任务完成失败")}})}else this.showToastMethod("请先登录")},getAward:function(){var t=this,e=r.globalData,a=e.uuid,s=e.token,i=e.userId,n=e.cityId,u=this.pureData,d=u.taskNo,c=u.riskForm,p=u.taskIdKey,h=u.taskRuleNo,l=u.taskRuleIdKey;o.request({url:"".concat(this.baseUrl).concat("/topcube/api/toc/task/sendTaskPrize"),method:"POST",data:{uuid:a,userId:i,cityId:n,taskNo:d,riskForm:c,taskIdKey:p,taskRuleNo:h,taskRuleIdKey:l,cubePageId:0,userType:"MEI_TUAN",mini_program_token:s},useSign:!0,success:function(e){if(e&&200===e.statusCode&&e.data){var a=e.data,s=a.code,o=a.msg;0===s?(t.setData({hasAward:!0}),t.showToastMethod("领取成功")):t.showToastMethod(o||"领取失败")}else t.showToastMethod("领取失败")},fail:function(){t.showToastMethod("领取失败")}})},countDown:function(){var t=this;this.pureData.timeoutIdCountDown=setTimeout((function(){var e=t.data.staySeconds;0===e?t.updateUserTask():(t.pureData.isShow&&t.setData({staySeconds:e-1}),t.countDown())}),1e3)},toBase64:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=i.utf8.parse(t);return i.base64.stringify(e)},showToastMethod:function(t){a.showToast({title:t,icon:"none",duration:2e3})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/daily-earn-coin-browse-task/index.js'});require("lancer-async/components/daily-earn-coin-browse-task/index.js");