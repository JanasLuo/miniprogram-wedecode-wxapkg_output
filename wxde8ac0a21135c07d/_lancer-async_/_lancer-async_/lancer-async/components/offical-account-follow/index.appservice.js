$gwx14_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_58 || [];
function gz$gwx14_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'avatar'])
Z([[7],[3,'avatar']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_58=true;
var x=['./lancer-async/components/offical-account-follow/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_58_1()
var oFT=_v()
_(r,oFT)
if(_oz(z,0,e,s,gg)){oFT.wxVkey=1
var fGT=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(oFT,fGT)
}
oFT.wxXCkey=1
oFT.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/offical-account-follow/index.wxml'] = [$gwx14_XC_58, './lancer-async/components/offical-account-follow/index.wxml'];else __wxAppCode__['lancer-async/components/offical-account-follow/index.wxml'] = $gwx14_XC_58( './lancer-async/components/offical-account-follow/index.wxml' );
	;__wxRoute = "lancer-async/components/offical-account-follow/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/offical-account-follow/index.js";define("lancer-async/components/offical-account-follow/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,n=require("../../../@babel/runtime/helpers/interopRequireDefault").default,o=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=n(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});function s(e){return new Promise((function(t){a.getStorage({key:e,success:function(e){t(e.data)},fail:function(){t()}})}))}Component({properties:{openId:String,name:String,introduction:String,avatar:String,buttonText:String,jumpPath:String,lxCategory:String,autoHideTime:Number,lancer:Object},data:{show:!1},ready:function(){this.checkShow()},detached:function(){clearTimeout(this.timeoutId)},pageLifetimes:{show:function(){this.checkShow()}},methods:{checkShow:(t=r(o().mark((function e(){var t,n,r,i,a,c=this;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,s("offical_account_follow_close_time");case 2:if(!(t=e.sent)){e.next=8;break}if(n=new Date,r=new Date(t),n.getDate()!==r.getDate()){e.next=8;break}return e.abrupt("return");case 8:if(!(i=this.properties.openId)){e.next=14;break}return e.next=12,this.getUnionId();case 12:a=e.sent,this.getPublic(i,a).then((function(e){0===e.isOnline?c.setData({show:!0},(function(){c.sendReport("MV","b_group_o3jclyge_mv"),c.timeoutId=setTimeout((function(){c&&c.hideComp()}),1e3*c.properties.autoHideTime)})):c.setData({show:!1})}));case 14:case"end":return e.stop()}}),e,this)}))),function(){return t.apply(this,arguments)}),getUnionId:function(){return new Promise((function(e){var t=getCurrentPages(),n=t[t.length-1]||{};if(n.lancerData&&n.lancerData.unionId)return e(n.lancerData.unionId);getApp().getWxIds?getApp().getWxIds().then((function(t){var n=t.unionId;e(n)}),(function(){e()})):e()}))},getPublic:function(e,t){return new Promise((function(n,o){a.request({url:"https://wxfans.meituan.com/fans/api/wechat/getFansInfoByUnionId",data:{unionId:t,wechatAppId:e},method:"GET",success:function(e){if(e.data){var t=e.data,r=t.status,i=t.data;0===r&&i?n(i):o()}else o()},fail:function(){o()}})}))},closeComp:function(){this.sendReport("MC","b_group_4b1rlygt_mc"),this.hideComp()},hideComp:function(){this.setData({show:!1},(function(){a.setStorage({key:"offical_account_follow_close_time",data:+new Date})}))},clickFollow:function(){this.sendReport("MC","b_group_o3jclyge_mc"),this.reportClickFollow(),a.navigateTo({url:this.properties.jumpPath})},reportClickFollow:(e=r(o().mark((function e(){var t,n,r,i,s,c;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getUnionId();case 2:t=e.sent,n=getCurrentPages(),r=n[n.length-1]||{},i=r.lancerData||{},s=i.poiId,c=i.poiName,t&&s&&c?a.request({url:"https://wxfans.meituan.com/fans/api/subscribe/setData",data:{unionId:t,scene:"menpiao",appId:this.properties.openId,data:{poiId:s,poiName:c}},method:"POST",success:function(e){console.log("API_REPORT_CLICK_FOLLOW success",e)},fail:function(e){console.log("API_REPORT_CLICK_FOLLOW fail",e)}}):console.log("关注上报失败，缺少数据：",t,s,c);case 7:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)}),sendReport:function(e,t){var n,o={id:this.properties.openId,title:this.properties.name},r=this.properties.lxCategory;switch(r&&(n={category:r}),e){case"MV":i.default.moduleView(t,o,n);break;case"MC":i.default.moduleClick(t,o,n)}},msgReport:function(e){var t=getApp();t.owl&&t.owl.error&&t.owl.error.pushError({sec_category:"关注公众号信息上报",content:e,category:"jsError",level:"info"},!0)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/offical-account-follow/index.js'});require("lancer-async/components/offical-account-follow/index.js");