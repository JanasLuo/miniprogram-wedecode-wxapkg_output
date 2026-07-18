$gwx16_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_11 || [];
function gz$gwx16_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([a,[3,'group-buying-item '],[[2,'?:'],[[7],[3,'isLastChild']],[1,'last-child'],[1,'']]])
Z([3,'labels__wrapper'])
Z([3,'lIndex'])
Z([3,'lItem'])
Z([[7],[3,'limitLabels']])
Z([3,'productId'])
Z([[2,'!=='],[[7],[3,'lIndex']],[[2,'-'],[[6],[[7],[3,'limitLabels']],[3,'length']],[1,1]]])
Z([[6],[[7],[3,'item']],[3,'sellNumDesc']])
Z([3,'right-btn'])
Z([3,'discount__wrapper'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'sellPrice']],[[6],[[7],[3,'item']],[3,'storePrice']]])
Z(z[11])
Z([3,'on-sale'])
Z([[2,'!'],[[7],[3,'timeIsEnd']]])
Z([[7],[3,'timeIsEnd']])
Z([[7],[3,'item']])
Z([3,'onCountDownFinish'])
Z([[6],[[7],[3,'item']],[3,'currentTime']])
Z([[6],[[7],[3,'item']],[3,'endTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_11=true;
var x=['./pages/show/detail/components/category/group-buying/item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_11_1()
var tYC=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var eZC=_n('view')
_rz(z,eZC,'class',2,e,s,gg)
var o2C=_v()
_(eZC,o2C)
var x3C=function(f5C,o4C,c6C,gg){
var o8C=_v()
_(c6C,o8C)
if(_oz(z,7,f5C,o4C,gg)){o8C.wxVkey=1
}
o8C.wxXCkey=1
return c6C
}
o2C.wxXCkey=2
_2z(z,5,x3C,e,s,gg,o2C,'lItem','lIndex','productId')
var b1C=_v()
_(eZC,b1C)
if(_oz(z,8,e,s,gg)){b1C.wxVkey=1
}
b1C.wxXCkey=1
_(tYC,eZC)
var c9C=_n('view')
_rz(z,c9C,'class',9,e,s,gg)
var o0C=_n('view')
_rz(z,o0C,'class',10,e,s,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,11,e,s,gg)){lAD.wxVkey=1
}
var aBD=_v()
_(o0C,aBD)
if(_oz(z,12,e,s,gg)){aBD.wxVkey=1
}
lAD.wxXCkey=1
aBD.wxXCkey=1
_(c9C,o0C)
var tCD=_n('view')
_rz(z,tCD,'class',13,e,s,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,14,e,s,gg)){eDD.wxVkey=1
}
var bED=_v()
_(tCD,bED)
if(_oz(z,15,e,s,gg)){bED.wxVkey=1
var oFD=_v()
_(bED,oFD)
if(_oz(z,16,e,s,gg)){oFD.wxVkey=1
var xGD=_mz(z,'group-purchase-count-down',['isCategory',-1,'bind:onCountDownFinish',17,'currentTime',1,'endTime',2],[],e,s,gg)
_(oFD,xGD)
}
oFD.wxXCkey=1
oFD.wxXCkey=3
}
eDD.wxXCkey=1
bED.wxXCkey=1
bED.wxXCkey=3
_(c9C,tCD)
_(tYC,c9C)
_(r,tYC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/group-buying/item/index.wxml'] = [$gwx16_XC_11, './pages/show/detail/components/category/group-buying/item/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/group-buying/item/index.wxml'] = $gwx16_XC_11( './pages/show/detail/components/category/group-buying/item/index.wxml' );
	;__wxRoute = "pages/show/detail/components/category/group-buying/item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/category/group-buying/item/index.js";define("pages/show/detail/components/category/group-buying/item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../../../../../scripts/date2"),i=(e=t)&&e.__esModule?e:{default:e},r=require("miniprogram-computed"),n=getApp();n.MovieComponent({properties:{item:{type:Object,value:{},observer:function(e){var t=e.currentTime,i=e.startTime,r=i-t;t>=i?this.setData({timeIsEnd:!0}):r<3e5&&this.startCountTime(r),e.labels&&this.setData({limitLabels:e.labels.slice(0,3)})}},onlyOneItem:{type:Boolean,value:!1},performanceId:{type:Number},cityId:{type:Number},isLastChild:{type:Boolean}},behaviors:[r],data:{interval:null,timeIsEnd:!1,sellTime:""},methods:{startCountTime:function(e){var t=this;clearInterval(this.data.interval);var i=e/1e3,r=0,n=setInterval((function(){++r>=i&&(t.setData({timeIsEnd:!0}),clearInterval(t.data.interval))}),1e3);this.setData({interval:n})},queryUrl:function(e,t){var i=e;return Object.keys(t).forEach((function(e){i=i.includes("?")?i+"&"+e+"="+t[e]:i+"?"+e+"="+t[e]})),i},handleClick:function(){this.data.timeIsEnd?this.stats("b_movie_ip0qmmzc_mc",{performance_id:this.properties.performanceId,groupbuying_id:this.properties.item.productId}):this.stats("b_movie_xgsgiwnt_mc",{performance_id:this.properties.performanceId,groupbuying_id:this.properties.item.productId}),n.goto("/pages/webview/webview?url="+encodeURIComponent(this.queryUrl(this.properties.item.detailLink,{cityId:this.properties.cityId})))},onCountDownFinish:function(){this.triggerEvent("onCountDownFinish")}},ready:function(){this.data.timeIsEnd?this.stats("view","b_movie_ip0qmmzc_mv",{performance_id:this.properties.performanceId,groupbuying_id:this.properties.item.productId}):this.stats("view","b_movie_xgsgiwnt_mv",{performance_id:this.properties.performanceId,groupbuying_id:this.properties.item.productId})},lifetimes:{detached:function(){clearInterval(this.data.interval)}},computed:{sellDate:function(e){return new i.default(e.item&&e.item.startTime).toString("MM月dd日")},sellTime:function(e){return new i.default(e.item&&e.item.startTime).toString("HH:mm")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/category/group-buying/item/index.js'});require("pages/show/detail/components/category/group-buying/item/index.js");