$gwx46_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_42 || [];
function gz$gwx46_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCardActived'])
Z([3,'onItemBtnTap'])
Z([3,'assist-history-item'])
Z([[2,'?:'],[[7],[3,'isSingleCard']],[1,'background-color: #FFFFFF;border-radius: 24rpx;margin: 0 24rpx;'],[1,'']])
Z([[7],[3,'isSingleCard']])
Z(z[4])
Z([3,'assist-history-content'])
Z([3,'task-icon'])
Z([[6],[[6],[[7],[3,'history']],[3,'inviteUserAssistanceAwardDetail']],[3,'listHeadPicture']])
Z([a,[3,'opacity:'],[[2,'?:'],[[2,'==='],[[7],[3,'statusDesc']],[1,'fail']],[1,'0.5'],[1,'1']],[3,';']])
Z([3,'content-right'])
Z(z[4])
Z([3,'product-info'])
Z([[2,'==='],[[7],[3,'statusDesc']],[1,'processing']])
Z([3,'task-processing-info'])
Z([[6],[[6],[[7],[3,'history']],[3,'inviteUserAssistanceAwardDetail']],[3,'originPrice']])
Z([[2,'&&'],[[7],[3,'endTimes']],[[2,'>'],[[6],[[7],[3,'endTimes']],[3,'length']],[1,0]]])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_42=true;
var x=['./pepper/pages/activities/join-group-assist-activity/components/history-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_42_1()
var oRV=_n('mp-dom-exposure')
_rz(z,oRV,'bindonActived',0,e,s,gg)
var fSV=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var cTV=_v()
_(fSV,cTV)
if(_oz(z,4,e,s,gg)){cTV.wxVkey=1
}
var hUV=_v()
_(fSV,hUV)
if(_oz(z,5,e,s,gg)){hUV.wxVkey=1
}
var oVV=_n('view')
_rz(z,oVV,'class',6,e,s,gg)
var cWV=_mz(z,'image',['class',7,'src',1,'style',2],[],e,s,gg)
_(oVV,cWV)
var oXV=_n('view')
_rz(z,oXV,'class',10,e,s,gg)
var lYV=_v()
_(oXV,lYV)
if(_oz(z,11,e,s,gg)){lYV.wxVkey=1
}
var aZV=_n('view')
_rz(z,aZV,'class',12,e,s,gg)
var t1V=_v()
_(aZV,t1V)
if(_oz(z,13,e,s,gg)){t1V.wxVkey=1
var e2V=_n('view')
_rz(z,e2V,'class',14,e,s,gg)
var b3V=_v()
_(e2V,b3V)
if(_oz(z,15,e,s,gg)){b3V.wxVkey=1
}
var o4V=_v()
_(e2V,o4V)
if(_oz(z,16,e,s,gg)){o4V.wxVkey=1
}
b3V.wxXCkey=1
o4V.wxXCkey=1
_(t1V,e2V)
}
else{t1V.wxVkey=2
var x5V=_v()
_(t1V,x5V)
if(_oz(z,17,e,s,gg)){x5V.wxVkey=1
}
x5V.wxXCkey=1
}
t1V.wxXCkey=1
_(oXV,aZV)
lYV.wxXCkey=1
_(oVV,oXV)
_(fSV,oVV)
cTV.wxXCkey=1
hUV.wxXCkey=1
_(oRV,fSV)
_(r,oRV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/activities/join-group-assist-activity/components/history-item/index.wxml'] = [$gwx46_XC_42, './pepper/pages/activities/join-group-assist-activity/components/history-item/index.wxml'];else __wxAppCode__['pepper/pages/activities/join-group-assist-activity/components/history-item/index.wxml'] = $gwx46_XC_42( './pepper/pages/activities/join-group-assist-activity/components/history-item/index.wxml' );
	;__wxRoute = "pepper/pages/activities/join-group-assist-activity/components/history-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/activities/join-group-assist-activity/components/history-item/index.js";define("pepper/pages/activities/join-group-assist-activity/components/history-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../@babel/runtime/helpers/interopRequireWildcard").default,e=require("../../../../../router/const"),i=require("../../../../../utils/path"),s=t(require("../../../../../utils/event")),a=require("../../../../../utils/time"),r=require("../../../../../utils/utils"),n=require("../../../../../model/activityStatus"),u=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0});Component({properties:{history:{type:Object,value:null,observer:function(t){t&&(this.setData({statusDesc:this.getStatusDesc(),cardStatusText:this.getCardStatus(),cardBtnText:this.getCardBtnText()}),t.status<70?this.initCountdown():this.clearPreState())}},index:{type:Number,value:-1},isSingleCard:{type:Boolean,value:!0}},data:{statusDesc:"processing",cardStatusText:"",statusColor:{processing:"#FF4B10",success:"#00C677",fail:"#666666"},cardBtnText:""},detached:function(){this.clearPreState()},pageLifetimes:{show:function(){(0,r.resetActionValid)()}},methods:{initCountdown:function(){var t=this,e=this.properties.history.expireTime;if(this._countDown&&(this._countDown.end(),this._countDown=null),e){var i=e,s=+new Date,r=i-s,n=Math.floor(r/36e5);r>0?this._countDown=n<24?new a.Countdown(i,(function(e){t.onChangeTime(e)}),{intervalTime:100,isMillisecond:!1}):new a.Countdown(s+36e6,(function(e){t.onChangeTime(e)}),{intervalTime:100,isMillisecond:!1}):this.clearPreState()}else this.clearPreState()},onChangeTime:function(t){var e={endTimes:t};t||(e.isEnd=!0),this.setData(e)},clearPreState:function(){this.data.endTimes&&this.setData({endTimes:null}),this._countDown&&(this._countDown.end(),this._countDown=null)},getStatusDesc:function(){switch(this.properties.history.status){case n.ActivityTaskStatus.default:case n.ActivityTaskStatus.doing:return"processing";case n.ActivityTaskStatus.prepareGetAward:case n.ActivityTaskStatus.preparePay:case n.ActivityTaskStatus.success:case n.ActivityTaskStatus.getAwardFailed:case n.ActivityTaskStatus.payAwardFailed:return"success";case n.ActivityTaskStatus.failed:return"fail";default:return"processing"}},getCardStatus:function(){switch(this.properties.history.status){case n.ActivityTaskStatus.doing:return"助力中";case n.ActivityTaskStatus.prepareGetAward:case n.ActivityTaskStatus.preparePay:case n.ActivityTaskStatus.success:case n.ActivityTaskStatus.getAwardFailed:case n.ActivityTaskStatus.payAwardFailed:return"助力成功";case n.ActivityTaskStatus.failed:return"助力失败";default:return"助力中"}},getCardBtnText:function(){return"去看看"},onItemBtnTap:function(){var t;if((0,r.isActionValid)()){var a=this.properties,n=a.history,o=a.index;this.triggerEvent("onCardTap",{history:n,index:o});var c=(0,i.getPageBackCount)(e.Routes.joinGroupAssistActivityInfoNew),d={aid:null===(t=null==n?void 0:n.inviteUserAssistanceAwardDetail)||void 0===t?void 0:t.activityId,tid:null==n?void 0:n.taskId,pid:null==n?void 0:n.participateId,tpid:null==n?void 0:n.taskProgressId,awardid:null==n?void 0:n.awardId};c<0?u.navigateTo({url:(0,i.getUrlParams)(e.Routes.joinGroupAssistActivityInfoNew,d)}):(s.default.emit(s.EventNames.JoinGroupAssistanceInfoChanged,d),u.navigateBack({delta:c}))}},onCardActived:function(){var t=this.properties,e=t.history,i=t.index;this.triggerEvent("onCardActived",{history:e,index:i})}}});
},{isPage:false,isComponent:true,currentFile:'pepper/pages/activities/join-group-assist-activity/components/history-item/index.js'});require("pepper/pages/activities/join-group-assist-activity/components/history-item/index.js");