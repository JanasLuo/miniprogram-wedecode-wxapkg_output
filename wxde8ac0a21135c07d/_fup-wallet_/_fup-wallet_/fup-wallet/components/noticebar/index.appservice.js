$gwx91_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx91_XC_2 || [];
function gz$gwx91_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx91_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx91_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx91_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_F _Aa _t _Ba _Ca _x _Da _Ea _Fa'])
Z([3,'_Ga _Ha _Ia _A'])
Z([3,'https://p0.meituan.net/ingee/18beceaf3a53872f8efa8c7cc51454fc40355.png'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'lists']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'onClick'])
Z([3,'fup-notice-content-swiper'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'_Na _Oa _Pa _A'])
Z([3,'https://p0.meituan.net/ingee/0d681e4230a9cd96e04dfbd12213ad36549.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx91_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx91_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx91_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx91_XC_2=true;
var x=['./fup-wallet/components/noticebar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx91_XC_2_1()
var oH=_n('view')
_rz(z,oH,'class',0,e,s,gg)
var cI=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(oH,cI)
var oJ=_v()
_(oH,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_mz(z,'view',['bindtap',7,'class',1,'data-index',2,'data-item',3],[],tM,aL,gg)
var xQ=_mz(z,'image',['class',11,'src',1],[],tM,aL,gg)
_(oP,xQ)
_(eN,oP)
return eN
}
oJ.wxXCkey=4
_2z(z,5,lK,e,s,gg,oJ,'item','index','{{item.id}}')
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx91_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-wallet/components/noticebar/index.wxml'] = [$gwx91_XC_2, './fup-wallet/components/noticebar/index.wxml'];else __wxAppCode__['fup-wallet/components/noticebar/index.wxml'] = $gwx91_XC_2( './fup-wallet/components/noticebar/index.wxml' );
	;__wxRoute = "fup-wallet/components/noticebar/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-wallet/components/noticebar/index.js";define("fup-wallet/components/noticebar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../utils/util"),s=n.observerMV,r=n.unObserverMV,a=require("../../utils/injections").lxSDK;Component({properties:{notices:{type:Object,value:"",observer:function(t,e){t&&(JSON.stringify(t)!==JSON.stringify(e)?this.handleAdData(t):this.handleMV())}},utmSource:{type:String,value:""},from:{type:String,value:""}},data:{lists:[],originlist:[],current:0,animationData:{},contentY:"",orientation:"left",colorConfig:{}},methods:{handleAdData:function(){var t=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],s=(n.length>1?[].concat(i(n),[n[0]]):n).map((function(t,i,n){return e(e({},t),{},{_id:t.id+"-"+i,_index:i,_isLast:n.length>1&&i===n.length-1})}));this.setData({originlist:n||[],lists:s||[]}),this.startTimeInterval(),setTimeout((function(){t.handleMV()}),500)},onClick:function(t){var e=t.currentTarget.dataset.item;this.triggerEvent("click",e)},handleMV:function(){var e=this;this.data.originlist&&0!==this.data.originlist.length&&(t=s(this,".fup-notice-content-swiper",(function(t){var i=t.dataset.item;if(i&&!i._isLast){var n={biz_id:i.bizId||"-999",config_id:i.configId||"-999",from:e.data.from||"-999",sub_title:i.noticeText||"-999",title:i.title||"-999",utm_source:e.data.utmSource||"-999"};a.moduleView("b_fup_ka2yhr0i_mv",n,{category:"fup"})}})))},stopTimeAnimate:function(){this.timeId&&(clearTimeout(this.timeId),this.timeId=null),this.resetTimeout&&(clearTimeout(this.resetTimeout),this.resetTimeout=null)},startTimeInterval:function(){var t=this;this.data.lists.length>1&&(this.timeId&&clearTimeout(this.timeId),this.timeId=setTimeout((function(){t.startAnimate((function(){t.startTimeInterval()}))}),5e3))},startAnimate:function(t){var e=this,i=this.data,n=i.current,s=i.lists,r=i.originlist,a=(n+1)%s.length;this.animate(".fup-notice-content-swiper-content",[{translate:[0,62*-n+"rpx"],offset:0},{translate:[0,62*-a+"rpx"],offset:1}],500,(function(){e.setData({current:a}),a===r.length&&(e.resetTimeout&&clearTimeout(e.resetTimeout),e.resetTimeout=setTimeout((function(){e.setData({current:0}),e.animate(".fup-notice-content-swiper-content",[{translate:[0,0]}],0)}),100)),t&&t()}))},pageLifetimes:{show:function(){this.startTimeInterval()},hide:function(){this.stopTimeAnimate()}},detached:function(){r(t),this.stopTimeAnimate()}}});
},{isPage:false,isComponent:true,currentFile:'fup-wallet/components/noticebar/index.js'});require("fup-wallet/components/noticebar/index.js");