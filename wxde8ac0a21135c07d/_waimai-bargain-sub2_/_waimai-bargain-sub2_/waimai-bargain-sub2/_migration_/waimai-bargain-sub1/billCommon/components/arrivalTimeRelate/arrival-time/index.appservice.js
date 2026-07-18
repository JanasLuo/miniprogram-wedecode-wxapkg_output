$gwx47_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx47_XC_12 || [];
function gz$gwx47_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx47_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'picker-body'])
Z([3,'hideArrivalTime'])
Z([3,'picker-close'])
Z([3,'picker-close-icon'])
Z([3,'https://p1.meituan.net/travelcube/24cb1140262d8fef69a726f37d10a52e501.png'])
Z([3,'arrival-time-left'])
Z([3,'arrival-time-day'])
Z([3,'1'])
Z([3,'arrival-time-right'])
Z([[2,'&&'],[[7],[3,'arrival_timelist']],[[2,'>'],[[6],[[7],[3,'arrival_timelist']],[3,'length']],[1,0]]])
Z([[7],[3,'arrival_timelist']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'dayIndex']],[[7],[3,'selectedDayIndex']]],[1,'arrival-time-active'],[1,'']])
Z([[7],[3,'scrollTop']])
Z(z[8])
Z(z[10])
Z(z[11])
Z([3,'index'])
Z([3,'onClickArrivalTimeItem'])
Z([a,[3,'arrival-time-item '],[[2,'?:'],[[2,'==='],[[7],[3,'unixtime']],[[6],[[7],[3,'item']],[3,'unixtime']]],[1,'selected'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'unixtime']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'unixtime']],[[6],[[7],[3,'item']],[3,'unixtime']]],[1,'arrival-time-active'],[1,'']])
Z([[2,'==='],[[7],[3,'unixtime']],[[6],[[7],[3,'item']],[3,'unixtime']]])
Z([3,'arrival-time-check'])
Z([3,'https://p0.meituan.net/ingee/517be7b17973c3521dc33d8ceec7c9fc623.png'])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx47_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx47_XC_12=true;
var x=['./waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/arrivalTimeRelate/arrival-time/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx47_XC_12_1()
var aHL=_v()
_(r,aHL)
if(_oz(z,0,e,s,gg)){aHL.wxVkey=1
var tIL=_n('view')
_rz(z,tIL,'class',1,e,s,gg)
var eJL=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var bKL=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(eJL,bKL)
_(tIL,eJL)
var oLL=_mz(z,'scroll-view',['class',6,'scrollIntoView',1,'scrollY',2],[],e,s,gg)
_(tIL,oLL)
var xML=_mz(z,'scroll-view',['class',9,'data-r',1,'data-test',2,'scrollIntoView',3,'scrollTop',4,'scrollY',5],[],e,s,gg)
var oNL=_v()
_(xML,oNL)
if(_oz(z,15,e,s,gg)){oNL.wxVkey=1
var fOL=_v()
_(oNL,fOL)
var cPL=function(oRL,hQL,cSL,gg){
var lUL=_mz(z,'view',['bindtap',18,'class',1,'data-unixtime',2,'id',3],[],oRL,hQL,gg)
var aVL=_v()
_(lUL,aVL)
if(_oz(z,22,oRL,hQL,gg)){aVL.wxVkey=1
var tWL=_mz(z,'image',['class',23,'src',1],[],oRL,hQL,gg)
_(aVL,tWL)
}
aVL.wxXCkey=1
aVL.wxXCkey=3
_(cSL,lUL)
return cSL
}
fOL.wxXCkey=4
_2z(z,16,cPL,e,s,gg,fOL,'item','index','index')
}
else{oNL.wxVkey=2
}
oNL.wxXCkey=1
oNL.wxXCkey=3
_(tIL,xML)
_(aHL,tIL)
}
aHL.wxXCkey=1
aHL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx47_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx47_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/arrivalTimeRelate/arrival-time/index.wxml'] = [$gwx47_XC_12, './waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/arrivalTimeRelate/arrival-time/index.wxml'];else __wxAppCode__['waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/arrivalTimeRelate/arrival-time/index.wxml'] = $gwx47_XC_12( './waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/arrivalTimeRelate/arrival-time/index.wxml' );
	;__wxRoute = "waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/arrivalTimeRelate/arrival-time/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/arrivalTimeRelate/arrival-time/index.js";define("waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/arrivalTimeRelate/arrival-time/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../../../@babel/runtime/helpers/objectSpread2"),i=e(require("../../../../../../../waimai-bargain-sub1/adapter/base/baseComponent/index.js")),a=require("../../../constants.js");(0,i.default)({properties:{arrivalTime:{type:Object,observer:function(e){e&&e.days&&this.setData(t({},e))}}},data:{show:!1,scrollTop:0,info:null,selectedDayIndex:0,unixtime:0,days:[],arrivalTimelist:[],expected_arrival_timelist:[]},methods:{hideArrivalTime:function(){this.setData({show:!1})},onClickArrivalTimeDay:function(e){var t=e.currentTarget.dataset.index,i=this.data.expected_arrival_timelist[t],a={dayIndex:t,scrollTop:0};"string"==typeof i?(a.arrival_timelist=null,a.info=i):(a.arrival_timelist=i,a.info=null),this.setData(a)},onClickArrivalTimeItem:function(e){var t=e.currentTarget.dataset.unixtime;this.setData({show:!1}),this.$base.logan({content:"提单页-修改预计送达时间，刷新提单页",unixtime:t},"K"),this.$base.fire(a.EVENT_KEY.REFRESH,a.EVENT_KEY_SCOPE.PAGE_PREVIEW_GLOBAL,{expected_arrival_time:t,formValidState:""})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/arrivalTimeRelate/arrival-time/index.js'});require("waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/arrivalTimeRelate/arrival-time/index.js");