$gwx53_XC_127=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_127 || [];
function gz$gwx53_XC_127_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_127_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_127_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_127_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'jump'])
Z([a,[3,'poi-container '],[[2,'?:'],[[7],[3,'isSoldOut']],[1,'sold-out'],[1,'']]])
Z([3,'poi-header'])
Z([a,[3,'poi-description '],[[2,'?:'],[[7],[3,'isSoldOutHasNextShow']],[1,'soldOutHasNextShow'],[1,'']]])
Z([[6],[[7],[3,'poi']],[3,'avgScoreDisplay']])
Z(z[4])
Z([[6],[[7],[3,'poi']],[3,'bareaNameV2']])
Z([[2,'!'],[[7],[3,'isDifferentCity']]])
Z([[2,'&&'],[[6],[[7],[3,'poi']],[3,'poiTagsDisplay']],[[2,'>'],[[6],[[6],[[7],[3,'poi']],[3,'poiTagsDisplay']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'poi']],[3,'dealList']])
Z([3,'index'])
Z([a,[3,'poi-deal '],[[2,'?:'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'poi']],[3,'poiTagsDisplay']]],[[2,'<='],[[6],[[6],[[7],[3,'poi']],[3,'poiTagsDisplay']],[3,'length']],[1,0]]],[1,'without-label'],[1,'']]])
Z([a,[3,'poi-deal-image '],[[2,'?:'],[[7],[3,'isSoldOutHasNextShow']],[1,'soldOutHasNextShowImg'],[1,'']]])
Z([3,'widthFix'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'imgUrl']],[[7],[3,'defaultImage']]])
Z([[6],[[7],[3,'item']],[3,'userTagDisplay']])
Z([3,'poi-deal-details'])
Z([[2,'&&'],[[6],[[7],[3,'poi']],[3,'businessTimeInfo']],[[6],[[7],[3,'item']],[3,'menuDisplay']]])
Z([3,'sec-row'])
Z([[6],[[7],[3,'poi']],[3,'businessTimeInfo']])
Z(z[17])
Z([[6],[[7],[3,'item']],[3,'menuDisplay']])
Z([[6],[[7],[3,'item']],[3,'valueDisplay']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'isSoldOut']],[[6],[[7],[3,'item']],[3,'startTimeDisplay']]])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_127_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_127_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_127=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_127=true;
var x=['./food/pages/mt/second-kill/components/sec-kill-poi/sec-kill-poi.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_127_1()
var bIFB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oJFB=_n('view')
_rz(z,oJFB,'class',2,e,s,gg)
var oLFB=_n('view')
_rz(z,oLFB,'class',3,e,s,gg)
var fMFB=_v()
_(oLFB,fMFB)
if(_oz(z,4,e,s,gg)){fMFB.wxVkey=1
}
var cNFB=_v()
_(oLFB,cNFB)
if(_oz(z,5,e,s,gg)){cNFB.wxVkey=1
}
var hOFB=_v()
_(oLFB,hOFB)
if(_oz(z,6,e,s,gg)){hOFB.wxVkey=1
}
var oPFB=_v()
_(oLFB,oPFB)
if(_oz(z,7,e,s,gg)){oPFB.wxVkey=1
}
fMFB.wxXCkey=1
cNFB.wxXCkey=1
hOFB.wxXCkey=1
oPFB.wxXCkey=1
_(oJFB,oLFB)
var xKFB=_v()
_(oJFB,xKFB)
if(_oz(z,8,e,s,gg)){xKFB.wxVkey=1
}
xKFB.wxXCkey=1
_(bIFB,oJFB)
var cQFB=_v()
_(bIFB,cQFB)
var oRFB=function(aTFB,lSFB,tUFB,gg){
var bWFB=_n('view')
_rz(z,bWFB,'class',11,aTFB,lSFB,gg)
var oXFB=_mz(z,'image',['class',12,'mode',1,'src',2],[],aTFB,lSFB,gg)
var xYFB=_v()
_(oXFB,xYFB)
if(_oz(z,15,aTFB,lSFB,gg)){xYFB.wxVkey=1
}
xYFB.wxXCkey=1
_(bWFB,oXFB)
var oZFB=_n('view')
_rz(z,oZFB,'class',16,aTFB,lSFB,gg)
var f1FB=_v()
_(oZFB,f1FB)
if(_oz(z,17,aTFB,lSFB,gg)){f1FB.wxVkey=1
var o4FB=_n('view')
_rz(z,o4FB,'class',18,aTFB,lSFB,gg)
var c5FB=_v()
_(o4FB,c5FB)
if(_oz(z,19,aTFB,lSFB,gg)){c5FB.wxVkey=1
}
var o6FB=_v()
_(o4FB,o6FB)
if(_oz(z,20,aTFB,lSFB,gg)){o6FB.wxVkey=1
}
var l7FB=_v()
_(o4FB,l7FB)
if(_oz(z,21,aTFB,lSFB,gg)){l7FB.wxVkey=1
}
c5FB.wxXCkey=1
o6FB.wxXCkey=1
l7FB.wxXCkey=1
_(f1FB,o4FB)
}
var c2FB=_v()
_(oZFB,c2FB)
if(_oz(z,22,aTFB,lSFB,gg)){c2FB.wxVkey=1
}
var h3FB=_v()
_(oZFB,h3FB)
if(_oz(z,23,aTFB,lSFB,gg)){h3FB.wxVkey=1
}
f1FB.wxXCkey=1
c2FB.wxXCkey=1
h3FB.wxXCkey=1
_(bWFB,oZFB)
_(tUFB,bWFB)
return tUFB
}
cQFB.wxXCkey=4
_2z(z,9,oRFB,e,s,gg,cQFB,'item','index','index')
_(r,bIFB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_127";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_127();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food/pages/mt/second-kill/components/sec-kill-poi/sec-kill-poi.wxml'] = [$gwx53_XC_127, './food/pages/mt/second-kill/components/sec-kill-poi/sec-kill-poi.wxml'];else __wxAppCode__['food/pages/mt/second-kill/components/sec-kill-poi/sec-kill-poi.wxml'] = $gwx53_XC_127( './food/pages/mt/second-kill/components/sec-kill-poi/sec-kill-poi.wxml' );
	;__wxRoute = "food/pages/mt/second-kill/components/sec-kill-poi/sec-kill-poi";__wxRouteBegin = true;__wxAppCurrentFile__="food/pages/mt/second-kill/components/sec-kill-poi/sec-kill-poi.js";define("food/pages/mt/second-kill/components/sec-kill-poi/sec-kill-poi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/typeof"),t=require("../../../../../common/index.js"),i=require("../../../../../fw/core/index.js"),s=require("../../consts"),a=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0}),o=require("../../secondKillService");(0,i.MsComponent)({properties:{poi:{type:Object,value:{},observer:"onPoiChange"},poiReqId:{type:String,value:"-999"},index:{type:Number,value:999},isLast:{type:Boolean,value:!1},defaultImage:{type:String,value:"https://p0.meituan.net/codeman/930a9248f10f32857489613f88a474f22564.png"},isDifferentCity:{type:Boolean,value:!1}},data:{isSoldOut:!1,dealId:"",progressLengthList:[],isSoldOutHasNextShow:!1},methods:{onPoiChange:function(){var e=this.data.poi;if(e&&e.dealList&&!(e.dealList.length<=0)){var t=e.dealList[0],i=t.isSoldOut,s=t.isSoldOut&&t.seckillStatusDisplay,a=e.dealList.map((function(e){return Math.max(2.88*e.soldPercent,28)}));this.setData({isSoldOut:i,progressLengthList:a,dealId:t.dealId,isSoldOutHasNextShow:s})}},jump:function(){var e=this.data.poi,i=void 0===e?{}:e,s=this.getValLab(i,this.data.index);t.lx.moduleClick("b_meishi_fdw1tiew_mc",s);var a=(i||{}).jumpUrl;this.triggerEvent("clickpoi",{jumpUrl:a})},getValLab:function(e,t){var i=e.dealList&&e.dealList.length&&e.dealList[0]||{};return{deal_id:i.dealId,index:t,poi_id:e.poiIdStr||e.poiId,poiIdEncrypt:e.poiIdEncrypt||"",shopuuid:e.shopUuid,button_name:i.seckillStatusDisplay,req_id:this.data.poiReqId}},onTabSeckillStatusDisplay:function(){var o=this.data.poi;if(o&&o.dealList&&!(o.dealList.length<=0)){var n=this.getValLab(o,this.data.index);t.lx.moduleClick("b_meishi_5p7iau85_mc",n);var d=o.dealList[0],l=d.seckillStatus,r=d.startTimeDisplay;if(l!==s.SECKILL_STATUS.WAITING_START&&l!==s.SECKILL_STATUS.SOLD_OUT||l===s.SECKILL_STATUS.SOLD_OUT&&!r)this.jump();else{var p=this,u={opType:d.hasSetRemind?0:1,dealId:d.dealId,poiId:o.poiIdStr||o.poiId,poiIdEncrypt:o.poiIdEncrypt,showId:p.data.isSoldOutHasNextShow?d.availableNextShow.showId:o.showId};d.hasSetRemind?p.requestUpdateRemindStatus(u):a.getSetting({withSubscriptions:!0,success:function(t){if(t&&t.subscriptionsSetting){var o=t.subscriptionsSetting,n=o.mainSwitch,d=o.itemSettings;"object"===e(d)&&d[s.templId]||!n||p.triggerEvent("openRemindModal"),!1!==n?a.requestSubscribeMessage?a.requestSubscribeMessage({tmplIds:[s.templId],_bizType:"0501",_scenesType:"spike01",success:function(e){"accept"===e[s.templId]?(console.log("接受推送"),p.requestUpdateRemindStatus(u)):console.log("订阅消息被拒绝")},fail:function(e){console.log(e)},complete:function(){p.triggerEvent("closeRemindModal")}}):a.showToast({title:"请升级微信版本，否则提醒功能不能使用哦",icon:"none",duration:1500}):a.showModal({title:"提示",content:"系统检测到您未打开订阅设置，是否前往设置",confirmText:"前往设置",showCancel:!0,success:function(e){e.confirm&&a.openSetting({withSubscriptions:!0,success:function(){}})}})}else(0,i.errorReport)("sec-poi.wx.getSetting未返回subscriptionsSetting",t,{level:"info"})}})}}},requestUpdateRemindStatus:function(e){var t=this;o.requestUpdateRemindStatus(e,"sec-kill-list").then((function(e){if(!e||!e.data)throw e;var i=1===e.data.status?"提醒设置成功，请留意微信服务通知":"提醒已取消，您可能会秒不到哦~";a.showToast({title:i,icon:"none",duration:2e3});var s=t.data.poi;t.triggerEvent("updateRemind",{poi:s})})).catch((function(t){var i="请求失败，请稍后重试";t&&400===t.code&&(i=1===e.opType?"设置提醒失败，请登录后重试":"取消提醒失败，请登录后重试"),a.showToast({title:i,icon:"none",duration:2e3})}))}}});
},{isPage:false,isComponent:true,currentFile:'food/pages/mt/second-kill/components/sec-kill-poi/sec-kill-poi.js'});require("food/pages/mt/second-kill/components/sec-kill-poi/sec-kill-poi.js");