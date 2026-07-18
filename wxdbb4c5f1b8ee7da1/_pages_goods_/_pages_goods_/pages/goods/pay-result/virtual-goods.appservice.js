$gwx13_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_3 || [];
function gz$gwx13_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[9],[[9],[[9],[[8],'btnHandler',[[7],[3,'btnHandler']]],[[8],'iconType',[[7],[3,'iconType']]]],[[8],'title',[[7],[3,'title']]]],[[8],'desc',[[7],[3,'desc']]]],[[8],'btnText',[[7],[3,'btnText']]]],[[8],'descIsArray',[[7],[3,'descIsArray']]]])
Z([3,'pay-result-default'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_3=true;
var x=['./pages/goods/pay-result/virtual-goods.wxml','../../../tpl/goods/pay-result-default.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_3_1()
var oFF=e_[x[0]].i
var fGF=e_[x[0]].j
_ai(oFF,x[1],e_,x[0],1,1)
var cHF=_v()
_(r,cHF)
var hIF=_oz(z,1,e,s,gg)
var oJF=_gd(x[0],hIF,e_,d_)
if(oJF){
var cKF=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cHF.wxXCkey=3
oJF(cKF,cKF,cHF,gg)
gg.f=cur_globalf
}
else _w(hIF,x[0],1,71)
_ic(x[2],e_,x[0],e,s,r,gg);
oFF.pop()
fGF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/pay-result/virtual-goods.wxml'] = [$gwx13_XC_3, './pages/goods/pay-result/virtual-goods.wxml'];else __wxAppCode__['pages/goods/pay-result/virtual-goods.wxml'] = $gwx13_XC_3( './pages/goods/pay-result/virtual-goods.wxml' );
	;__wxRoute = "pages/goods/pay-result/virtual-goods";__wxRouteBegin = true;__wxAppCurrentFile__="pages/goods/pay-result/virtual-goods.js";define("pages/goods/pay-result/virtual-goods.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var s=arguments[t];for(var o in s)Object.prototype.hasOwnProperty.call(s,o)&&(e[o]=s[o])}return e},t=getApp(),s=require("../scripts/goods-pay-result/framework/index"),o=require("../scripts/goods-pay-result/config/default-config"),r=e({},o.statusMap),a=e({app:t},s,{onLoad:function(e){this.options=e,a.val_cid="c_movie_xrp369mo",a.val_lab={pagesource:""+e.pagesource},this.fetchHook()},fetchHook:function(){var s=this,o=this.options.disOrderId,a={token:t.$user.token};return t.request().config("barLoading",!0).get("/goods/trade/order/"+o+"/pay/result.json").header(a).query({order_id:o}).host("api").ta().end().then((function(o){var a=o.body.data;o.body.success&&3===a.status?(s.setData(e({},a,{title:"购买成功",desc:[{type:"text",text:"购买成功，请注意查收短信或至活动首页 - "},{type:"link",text:"“购买记录”",handler:"toRecordList"},{type:"text",text:"中查看"}],descIsArray:!0,iconType:"success",btnText:"返回",btnHandler:"back"})),s.stats("view","b_movie_r59xkvcb_mv",{pagesource:s.options.pagesource,status:1})):o.body.success&&2===a.status?(s.setData(e({},a,r[a.status])),s.stats("view","b_movie_r59xkvcb_mv",{pagesource:s.options.pagesource,status:0})):(s.setData({title:"出错了",desc:t.getPropSafely("body.error.message",o,"未知原因，请刷新或返回"),iconType:"waiting",btnText:"刷新结果",btnHandler:"fetchHook"}),s.reportError({message:"虚拟商品-请求订单结果报错-res",res:o}))})).catch((function(e){s.toast(e.message),s.setData({title:"未知错误",desc:"请刷新重试或者返回",iconType:"waiting",btnText:"刷新结果",btnHandler:"fetchHook"}),s.reportError({message:"虚拟商品-请求订单结果出错-catch",error:{stack:e.stack,message:e.message},requestHeader:a})}))},toRecordList:function(){wx.navigateTo({url:"/pages/membercard/coupons"})}});t.MoviePage(a)}();
},{isPage:true,isComponent:true,currentFile:'pages/goods/pay-result/virtual-goods.js'});require("pages/goods/pay-result/virtual-goods.js");