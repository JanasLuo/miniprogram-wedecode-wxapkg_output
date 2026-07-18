$gwx_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_71 || [];
function gz$gwx_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'formReset'])
Z([3,'formSubmit'])
Z([3,'true'])
Z([3,'group-record-botto-right'])
Z([[2,'=='],[[6],[[7],[3,'info']],[3,'matchOrderState']],[1,3]])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'info']],[3,'matchOrderState']],[1,3]],[[2,'||'],[[2,'=='],[[6],[[7],[3,'info']],[3,'matchState']],[1,3]],[[2,'=='],[[6],[[7],[3,'info']],[3,'matchState']],[1,4]]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'info']],[3,'matchOrderState']],[1,2]],[[2,'=='],[[6],[[7],[3,'info']],[3,'matchState']],[1,1]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'info']],[3,'matchOrderState']],[1,1]],[[2,'=='],[[6],[[7],[3,'info']],[3,'matchState']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_71=true;
var x=['./pages/compents/orderRecord/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_71_1()
var a4R=_mz(z,'form',['bindreset',0,'bindsubmit',1,'reportSubmit',1],[],e,s,gg)
var t5R=_n('view')
_rz(z,t5R,'class',3,e,s,gg)
var e6R=_v()
_(t5R,e6R)
if(_oz(z,4,e,s,gg)){e6R.wxVkey=1
}
var b7R=_v()
_(t5R,b7R)
if(_oz(z,5,e,s,gg)){b7R.wxVkey=1
}
var o8R=_v()
_(t5R,o8R)
if(_oz(z,6,e,s,gg)){o8R.wxVkey=1
}
var x9R=_v()
_(t5R,x9R)
if(_oz(z,7,e,s,gg)){x9R.wxVkey=1
}
e6R.wxXCkey=1
b7R.wxXCkey=1
o8R.wxXCkey=1
x9R.wxXCkey=1
_(a4R,t5R)
_(r,a4R)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/compents/orderRecord/index.wxml'] = [$gwx_XC_71, './pages/compents/orderRecord/index.wxml'];else __wxAppCode__['pages/compents/orderRecord/index.wxml'] = $gwx_XC_71( './pages/compents/orderRecord/index.wxml' );
	;__wxRoute = "pages/compents/orderRecord/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/compents/orderRecord/index.js";define("pages/compents/orderRecord/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../utils/util.js"),t=require("../../../utils/https.js"),n=require("../../../utils/pingpp.js"),a=require("../../../utils/md5.js"),c=getApp();Component({properties:{info:Object},data:{},methods:{goEdit:function(e){var t=e.currentTarget.dataset.order;wx.navigateTo({url:"/match/pages/edit-first/edit-first?id=".concat(t)})},goMatch:function(){wx.navigateTo({url:"/match/pages/match-info/match-info?id=".concat(this.data.info.id)})},formSubmit:function(e){c.formSubmit(e)},goPay:function(){var n=this,a=wx.getStorageSync("myLocationInfo");t.requestPost({url:e.pageInfo.BSurl+e.apiInfo.matchOrderPayOrder,params:{accessToken:a.accessToken,id:this.data.info.matchOrderId,"matchOrder.channel":"wx_lite"},message:"获取订单信息",success:function(e){n.pay(e.matchorder)},fail:function(e){}},!0)},pay:function(o){o.id;var r=wx.getStorageSync("myLocationInfo"),s="1,"+c.numMulti(o.amount,100),i=a.hexMD5(s),u={accessToken:r.accessToken,orderNo:o.sn,amount:c.numMulti(o.amount,100),channel:"wx_lite",orderType:"matchOrder",subject:o.name,body:o.name,code:wx.getStorageSync("openid"),safe:i};t.requestPostPay({url:e.pageInfo.payUrl,params:u,message:"获取支付信息",success:function(e){var t=e;t=JSON.stringify(t),n.createPayment(e,(function(e,t){"success"==e&&wx.navigateTo({url:"/match/pages/pay-success/pay-success?age=people"})}))},fail:function(e){}})},deleteOrder:function(n){var a=n.currentTarget,c=this,o=wx.getStorageSync("myLocationInfo");wx.showModal({title:"删除确认",content:"是否确认删除该记录？",confirmText:"再想想",cancelText:"确认删除",cancelColor:"#3CC51F",confirmColor:"#000000",success:function(n){n.confirm||t.requestPost({url:e.pageInfo.BSurl+e.apiInfo.matchOrderDelete,params:{id:a.dataset.order,accessToken:o.accessToken},message:"获取信息",success:function(e){c.triggerEvent("myevent",{deleteSuccess:!0})},fail:function(e){}})}})},cancelOrder:function(n){var a=n.currentTarget,c=this,o=wx.getStorageSync("myLocationInfo");wx.showModal({title:"取消确认",content:"是否确认取消该订单？",confirmText:"再想想",cancelText:"确认取消",cancelColor:"#3CC51F",confirmColor:"#000000",success:function(n){n.confirm||t.requestPost({url:e.pageInfo.BSurl+e.apiInfo.matchOrderCancel,params:{id:a.dataset.order,accessToken:o.accessToken},message:"获取信息",success:function(e){c.triggerEvent("myevent",{deleteSuccess:!0})},fail:function(e){}})}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/compents/orderRecord/index.js'});require("pages/compents/orderRecord/index.js");