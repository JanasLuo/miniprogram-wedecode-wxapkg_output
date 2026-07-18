$gwx38_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_23 || [];
function gz$gwx38_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onScroll'])
Z([3,'gA activity-scoll w-full box-border whitespace-nowrap br-18'])
Z([1,true])
Z([1,false])
Z(z[3])
Z([a,[3,'px-18 inline-block '],[[12],[[6],[[7],[3,'mtools']],[3,'getItemCls']],[[5],[[7],[3,'activitySwiperList']]]],[3,' inline-flex']])
Z([[7],[3,'activitySwiperList']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([3,'itemClick'])
Z([3,'item relative mr-12 bg-white inline-flex justify-center items-center'])
Z([[7],[3,'index']])
Z([3,'block img-margin js_mv_activity_item'])
Z(z[10])
Z([[6],[[7],[3,'item']],[3,'iconUrl']])
Z([[9],[[8],'width',[1,'36rpx']],[[8],'height',[1,'36rpx']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'bubble']],[[7],[3,'canUseBgImg']]])
Z([[9],[[9],[[8],'text',[[6],[[6],[[7],[3,'item']],[3,'bubble']],[3,'text']]],[[8],'right',[1,'-8rpx']]],[[8],'bottom',[1,'42rpx']]])
Z([3,'bubble'])
Z([[7],[3,'loading']])
Z([3,'inline-flex'])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_23=true;
var x=['./youxuan/32c3.wxml','./e399.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_23_1()
var o6O=e_[x[0]].i
_ai(o6O,x[1],e_,x[0],1,40)
var f7O=_mz(z,'scroll-view',['enhanced',-1,'bindscroll',0,'class',1,'scrollX',1,'showScrollbar',2,'throttle',3],[],e,s,gg)
var c8O=_n('view')
_rz(z,c8O,'class',5,e,s,gg)
var o0O=_v()
_(c8O,o0O)
var cAP=function(lCP,oBP,aDP,gg){
var eFP=_mz(z,'view',['bind:tap',8,'class',1,'data-index',2],[],lCP,oBP,gg)
var oHP=_mz(z,'aebi',['isBlockImg',-1,'class',11,'data-index',1,'src',2,'webpConf',3],[],lCP,oBP,gg)
_(eFP,oHP)
var bGP=_v()
_(eFP,bGP)
if(_oz(z,15,lCP,oBP,gg)){bGP.wxVkey=1
var xIP=_v()
_(bGP,xIP)
var oJP=_oz(z,17,lCP,oBP,gg)
var fKP=_gd(x[0],oJP,e_,d_)
if(fKP){
var cLP=_1z(z,16,lCP,oBP,gg) || {}
var cur_globalf=gg.f
xIP.wxXCkey=3
fKP(cLP,cLP,xIP,gg)
gg.f=cur_globalf
}
else _w(oJP,x[0],1,802)
}
bGP.wxXCkey=1
_(aDP,eFP)
return aDP
}
o0O.wxXCkey=4
_2z(z,6,cAP,e,s,gg,o0O,'item','index','{{item.name}}')
var h9O=_v()
_(c8O,h9O)
if(_oz(z,18,e,s,gg)){h9O.wxVkey=1
var hMP=_n('afcf')
_rz(z,hMP,'class',19,e,s,gg)
_(h9O,hMP)
}
h9O.wxXCkey=1
h9O.wxXCkey=3
_(f7O,c8O)
_(r,f7O)
o6O.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan/32c3.wxml'] = [$gwx38_XC_23, './youxuan/32c3.wxml'];else __wxAppCode__['youxuan/32c3.wxml'] = $gwx38_XC_23( './youxuan/32c3.wxml' );
	;__wxRoute = "youxuan/32c3";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan/32c3.js";define("youxuan/32c3.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../@babel/runtime/helpers/defineProperty"),t=require("./7ef8.js").Component,i=require("./1838.js")(require("./8e21.js")),r=require("./24f9.js"),s=require("./b035.js");require("./b8a1.js")(t),(0,r.defineComponent)({behaviors:[(0,s.categoryBehavior)({MN:"[activity-swiper]",moduleType:1})],properties:{activitySwiperList:{type:Array,observer:function(e){e&&e.length&&this.createObsever()}},loading:Boolean},data:{},ready:function(){this.createObsever()},methods:{getActivitySwiperList:function(){return this.data.activitySwiperList},createObsever:function(){var e=this;this.observer&&this.observer.disconnect(),this.observer=this.createIntersectionObserver({observeAll:!0}).relativeToViewport(),this.observer.observe(".js_mv_activity_item",(function(t){if(t.intersectionRatio>0){var r=t.dataset.index,s=e.getActivitySwiperList()[r],a={currentTarget:{dataset:{index:r}},detail:{bid:"b_youxuan_5tg8q1g4_mv",lxParams:(0,i.default)({},s,{index:r})}};e.reportResult||(e.reportResult={}),e.reportResult[""+r]||!s||s.fromCache||(e.reportResult[""+r]=!0,e.onMvReport(a))}}))},itemClick:function(t){var i=this,r=this.getActivitySwiperList(),s=t.currentTarget.dataset.index,a=r[s];this.behaviorClick({category:a,lxType:"activity",onHideBubble:function(){i.setData(e({},"activitySwiperList["+s+"].bubble",!1))}})},onMvReport:function(e){var t=this.getActivitySwiperList()[e.currentTarget.dataset.index];this.behaviorMv({e:e,category:t,lxType:"activity"})},onScroll:function(){this.triggerEvent("scroll")}}});
},{isPage:false,isComponent:true,currentFile:'youxuan/32c3.js'});require("youxuan/32c3.js");