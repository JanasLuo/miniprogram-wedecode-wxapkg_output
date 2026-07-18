$gwx73_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_5 || [];
function gz$gwx73_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuPrize'])
Z([[7],[3,'showShare']])
Z([[7],[3,'showChange']])
Z([3,'couponPrize'])
Z([3,'result-coupon'])
Z([[6],[[7],[3,'extraInfo']],[3,'quota']])
Z([[2,'&&'],[[7],[3,'extraInfo']],[[6],[[7],[3,'extraInfo']],[3,'rewardLimitStr']]])
Z([3,'otherPrize'])
Z([[2,'>'],[[6],[[7],[3,'skuList']],[3,'length']],[1,0]])
Z(z[2])
Z([[7],[3,'startLottery']])
Z([3,'lottery-mask'])
Z([a,[3,'background-image: url('],[[2,'?:'],[[2,'||'],[[2,'=='],[[7],[3,'crossAnimStatus']],[1,1]],[[2,'=='],[[7],[3,'crossAnimStatus']],[1,2]]],[[7],[3,'crossAnimPartOneUrl']],[[7],[3,'crossAnimPartTwoUrl']]],[3,')']])
Z([3,'reward-result'])
Z([[2,'||'],[[2,'=='],[[6],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]],[3,'rewardType']],[1,1]],[[2,'=='],[[6],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]],[3,'rewardType']],[1,3]]])
Z([[9],[[9],[[9],[[9],[[10],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]]],[[8],'shareSwitch',[[7],[3,'shareSwitch']]]],[[8],'showShare',[[2,'>'],[[6],[[7],[3,'shareTextGroup']],[3,'length']],[1,0]]]],[[8],'showChange',[[2,'>'],[[6],[[7],[3,'shareTextGroup']],[3,'length']],[1,1]]]],[[8],'shareText',[[6],[[6],[[7],[3,'shareTextGroup']],[[7],[3,'shareTextIdx']]],[3,'textContent']]]])
Z(z[0])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]],[3,'rewardType']],[1,2]])
Z([[9],[[9],[[10],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]]],[[8],'showChange',[[2,'>'],[[6],[[7],[3,'skuGroup']],[3,'length']],[1,1]]]],[[8],'skuList',[[6],[[7],[3,'skuGroup']],[[7],[3,'skuGroupIdx']]]]])
Z(z[7])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]],[3,'rewardType']],[1,4]])
Z([[10],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]]])
Z(z[3])
Z([3,'triggerContinue'])
Z([3,'result-btn'])
Z([[6],[[7],[3,'result']],[3,'isUsable']])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'result']],[3,'remainCostTime']],[1,0]],[[2,'!='],[[6],[[7],[3,'result']],[3,'poolType']],[1,4]]])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]],[3,'rewardGrade']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_5=true;
var x=['./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml'];d_[x[0]]={}
d_[x[0]]["skuPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_5_1()
var b=x[0]+':skuPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["couponPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_5_1()
var b=x[0]+':couponPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',4,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["otherPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_5_1()
var b=x[0]+':otherPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,8,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,9,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_5_1()
var b9B=_v()
_(r,b9B)
if(_oz(z,10,e,s,gg)){b9B.wxVkey=1
var o0B=_mz(z,'view',['catchmove',-1,'class',11,'style',1],[],e,s,gg)
var xAC=_n('view')
_rz(z,xAC,'class',13,e,s,gg)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,14,e,s,gg)){oBC.wxVkey=1
var cDC=_v()
_(oBC,cDC)
var hEC=_oz(z,16,e,s,gg)
var oFC=_gd(x[0],hEC,e_,d_)
if(oFC){
var cGC=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
cDC.wxXCkey=3
oFC(cGC,cGC,cDC,gg)
gg.f=cur_globalf
}
else _w(hEC,x[0],77,20)
}
else if(_oz(z,17,e,s,gg)){oBC.wxVkey=2
var oHC=_v()
_(oBC,oHC)
var lIC=_oz(z,19,e,s,gg)
var aJC=_gd(x[0],lIC,e_,d_)
if(aJC){
var tKC=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
oHC.wxXCkey=3
aJC(tKC,tKC,oHC,gg)
gg.f=cur_globalf
}
else _w(lIC,x[0],82,20)
}
else if(_oz(z,20,e,s,gg)){oBC.wxVkey=3
var eLC=_v()
_(oBC,eLC)
var bMC=_oz(z,22,e,s,gg)
var oNC=_gd(x[0],bMC,e_,d_)
if(oNC){
var xOC=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
eLC.wxXCkey=3
oNC(xOC,xOC,eLC,gg)
gg.f=cur_globalf
}
else _w(bMC,x[0],87,20)
}
var oPC=_mz(z,'view',['bindtap',23,'class',1],[],e,s,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,25,e,s,gg)){fQC.wxVkey=1
var cRC=_v()
_(fQC,cRC)
if(_oz(z,26,e,s,gg)){cRC.wxVkey=1
}
cRC.wxXCkey=1
}
else{fQC.wxVkey=2
}
fQC.wxXCkey=1
_(xAC,oPC)
var fCC=_v()
_(xAC,fCC)
if(_oz(z,27,e,s,gg)){fCC.wxVkey=1
}
oBC.wxXCkey=1
fCC.wxXCkey=1
_(o0B,xAC)
_(b9B,o0B)
}
b9B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml'] = [$gwx73_XC_5, './pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml'] = $gwx73_XC_5( './pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/lottery/result-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/lottery/result-dialog/index.js";define("pages/marketing/lucky-coming/components/lottery/result-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1;t=Math.max(t,0);var r=null==e?0:e.length;if(!r||t<1)return[];for(var a=0,s=0,o=new Array(Math.ceil(r/t));a<r;)o[s++]=e.slice(a,a+=t);return o}function t(e){return!(!e.rewardInfoList||0===e.rewardInfoList.length)&&(2!=e.rewardInfoList[0].rewardType&&4!=e.rewardInfoList[0].rewardType&&!(!e.randomTexts||0===e.randomTexts.length))}var r=function(){function e(e,t){var r=[],a=!0,s=!1,o=void 0;try{for(var i,n=e[Symbol.iterator]();!(a=(i=n.next()).done)&&(r.push(i.value),!t||r.length!==t);a=!0);}catch(e){s=!0,o=e}finally{try{!a&&n.return&&n.return()}finally{if(s)throw o}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),a=require("../../../../../../bases/component.js"),s=require("../../../utils/api.js"),o=require("../../../utils/log.js");new a.JDComponent({properties:{startLottery:{type:Boolean,value:!1},channel:{type:String,value:""},poolId:{type:String,value:""},orderId:{type:String,value:""},crossAnimPartOneUrl:{type:String,value:""},crossAnimPartTwoUrl:{type:String,value:""}},observers:{startLottery:function(e){var t=this;e?(this.setData({crossAnimStatus:1}),setTimeout(function(){t.setData({crossAnimStatus:2}),t.getResult()},3e3)):this.setData({crossAnimDone:!1})}},data:{crossAnimStatus:0,showChange:!0,shareSwitch:!0,shareTextIdx:0,skuGroup:[],result:{}},lifetimes:{attached:function(){},detached:function(){}},methods:{exposure:function(){var e=this.data.result,t=e.rewardInfoList,r=e.remainCostTime;t[0]&&o.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_awardPopExpo",eparam:{skuid:t[0].rewardSkuId,gameLevel:r,awardType:t[0].rewardType,awardClass:t[0].rewardGrade}})},getResult:function(){var r=this,a=arguments.length>0&&void 0!==arguments[0]&&arguments[0],i=this.properties,n=i.channel,d=i.poolId,u=i.orderId;(0,s.requestDataBySign)("bocai_order_getStatus",{channel:n,poolId:d,orderId:u}).then(function(s){var i=s.data,n=s.code,d=s.subCode,u=s.message;0===n&&0===d?(r.setData({result:i,crossAnimStatus:3,shareSwitch:t(i),shareTextIdx:0,shareTextGroup:i.randomTexts||[],showChange:i.randomTexts&&i.randomTexts.length>1,skuGroupIdx:0,skuGroup:e(i.skuFeedByIds,6)}),setTimeout(function(){r.setData({crossAnimStatus:4}),r.triggerEvent("pagedatareload",void 0,{composed:!0,bubbles:!0}),r.exposure()},950)):a||113!==d&&114!==d?113===d||114===d?r.triggerEvent("error",{message:"请耐心等待奖励到账~\n若发奖失败\n会原路返回您支付的金额"}):118===d?r.triggerEvent("error",{message:"奖品发放中\n预计7-10日到账"}):115===d||117===d?r.triggerEvent("error",{message:"来晚一步，奖励都发完了\n明天早点来吧"}):119===d?r.triggerEvent("error",{message:"你已经享受过新用户福利啦\n去看看别的奖池吧~"}):(console.log(u),r.triggerEvent("error",{message:"活动太火爆了\n去看看别的吧"})):(wx.showToast({title:"请再耐心等待一会~",icon:"none",duration:3e3}),o.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_retryExpo"}),setTimeout(function(){r.getResult(!0)},3e3))})},changeShareSwitch:function(){this.setData({shareSwitch:!this.data.shareSwitch})},closeResult:(0,s.throttle)(function(){this.shareOrder(),this.triggerEvent("close")}),shareOrder:function(){var e=this.data,t=e.shareSwitch,r=e.shareTextIdx,a=e.shareTextGroup,o=this.properties,i=o.channel,n=o.poolId,d=o.orderId;if(t){var u=a[r];(0,s.requestDataBySign)("bocai_shareOrder",{channel:i,poolId:n,orderId:d,textId:u.textId})}},triggerContinue:(0,s.throttle)(function(){var e=this.data.result,t=e.rewardInfoList,a=void 0===t?[]:t,s=e.isUsable,i=r(a,1)[0],n=void 0===i?{}:i;[1,3].indexOf(n.rewardType)>=0?this.gotoTrade({skuid:n.rewardSkuId,grade:n.rewardGrade,type:n.rewardType}):4==n.rewardType?(this.$goto("/pages/search/subPackages/coupon/coupon",{batch:n.extraInfo.id}),this.closeResult()):s?(this.shareOrder(),this.triggerEvent("continue")):(this.$goto("/pages/marketing/glb/glb/index?id=822&channel=fruit"),this.closeResult()),o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_againbutton",eparam:{awardClass:n.rewardGrade,skuid:n.rewardSkuId,awardType:n.rewardType}})}),gotoTrade:(0,s.throttle)(function(e){var t=e.skuid,r=e.grade,a=e.type;o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_orderbutton",eparam:{awardClass:r,skuid:t,awardType:a}}),this.$goto("/pages/pay/index/index",{sku:t,num:1}),this.closeResult()}),randomShareText:function(){var e=this.properties.shareTextGroup,t=this.data.shareTextIdx+1;t===e.length&&(t=0),o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_changebutton"}),this.setData({shareTextIdx:t})},gotoGoods:(0,s.throttle)(function(e){var t=this.data,r=t.result,a=t.skuGroup,s=t.skuGroupIdx,i=e.currentTarget.dataset.skuid;o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_awardPop",eparam:{skuid:i,awardType:r.rewardInfoList[0].rewardType,productListId:a[s].map(function(e){return e.skuId})}}),this.$gotoItem({sku:i})}),changeSkuGroup:function(){var e=this.data,t=e.skuGroup,r=e.skuGroupIdx;this.setData({skuGroupIdx:r==t.length-1?0:r+1}),o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_changelistButton"})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/lottery/result-dialog/index.js'});require("pages/marketing/lucky-coming/components/lottery/result-dialog/index.js");