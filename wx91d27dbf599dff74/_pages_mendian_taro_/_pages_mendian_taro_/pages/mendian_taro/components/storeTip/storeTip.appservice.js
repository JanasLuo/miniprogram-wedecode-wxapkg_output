$gwx23_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_35 || [];
function gz$gwx23_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'store-show'])
Z([[2,'=='],[[6],[[7],[3,'receiveKey']],[3,'type']],[1,0]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'receiveKey']],[3,'type']],[1,1]],[[2,'=='],[[6],[[7],[3,'receiveKey']],[3,'type']],[1,2]]])
Z([[2,'=='],[[6],[[7],[3,'receiveKey']],[3,'type']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_35=true;
var x=['./pages/mendian_taro/components/storeTip/storeTip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_35_1()
var oNL=_n('view')
_rz(z,oNL,'class',0,e,s,gg)
var fOL=_v()
_(oNL,fOL)
if(_oz(z,1,e,s,gg)){fOL.wxVkey=1
}
var cPL=_v()
_(oNL,cPL)
if(_oz(z,2,e,s,gg)){cPL.wxVkey=1
}
var hQL=_v()
_(oNL,hQL)
if(_oz(z,3,e,s,gg)){hQL.wxVkey=1
}
fOL.wxXCkey=1
cPL.wxXCkey=1
hQL.wxXCkey=1
_(r,oNL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/storeTip/storeTip.wxml'] = [$gwx23_XC_35, './pages/mendian_taro/components/storeTip/storeTip.wxml'];else __wxAppCode__['pages/mendian_taro/components/storeTip/storeTip.wxml'] = $gwx23_XC_35( './pages/mendian_taro/components/storeTip/storeTip.wxml' );
	;__wxRoute = "pages/mendian_taro/components/storeTip/storeTip";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/storeTip/storeTip.js";define("pages/mendian_taro/components/storeTip/storeTip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/biz"),e=require("../../../../bases/component"),i=require("../../utils/util");new e.JDComponent({properties:{showInformation:String},data:{receiveKey:"",noStore:{src:(0,i.isJingXi)()?"https://img10.360buyimg.com/img/s308x308_jfs/t1/159902/17/17169/18448/606e6d63Ef402283e/1083eef651928eda.png":"https://storage.360buyimg.com/static-common/daojia/store_stop.png",word:"门店不存在或已关闭",tip:"看看别的门店吧",type:0},netless:{src:(0,i.isJingXi)()?"https://img10.360buyimg.com/img/s308x308_jfs/t1/161911/17/17061/23515/606e6d5fE88663c82/78ee718e02ceb382.png":"//img12.360buyimg.com/img/s308x308_jfs/t1/119970/34/12833/10253/5f633ae4Ec13a4def/011f2a80497dc745.png",tip:"网络走失了，刷新试试",button:"刷新",type:1},classless:{src:(0,i.isJingXi)()?"https://img10.360buyimg.com/img/s308x308_jfs/t1/161911/17/17061/23515/606e6d5fE88663c82/78ee718e02ceb382.png":"//img12.360buyimg.com/img/s308x308_jfs/t1/119970/34/12833/10253/5f633ae4Ec13a4def/011f2a80497dc745.png",tip:"服务器繁忙，请稍后再试",button:"刷新",type:1},noGood:{src:(0,i.isJingXi)()?"https://img10.360buyimg.com/img/s308x308_jfs/t1/159902/17/17169/18448/606e6d63Ef402283e/1083eef651928eda.png":"https://storage.360buyimg.com/static-common/daojia/store_stop.png",tip:"店内暂无商品",type:2},noResult:{src:(0,i.isJingXi)()?"https://img10.360buyimg.com/img/s308x308_jfs/t1/159902/17/17169/18448/606e6d63Ef402283e/1083eef651928eda.png":"https://storage.360buyimg.com/static-common/daojia/store_stop.png",tip:"没有找到符合的商品",type:2},storeList:{src:(0,i.isJingXi)()?"https://img12.360buyimg.com/img/s308x308_jfs/t1/175884/4/2574/15922/606e6d63E6a666285/3a1a2093f62c1020.png":"https://storage.360buyimg.com/static-common/daojia/store_picture.png",word:"门店休息中",tip:"暂不接受新的订单哦",type:0,rest:!0}},methods:{childButton:function(){this.triggerEvent("event")}},attached:function(){var e=this.properties.showInformation;this.setData({receiveKey:this.data[e]}),t.bizHelper.exceptionReport(t.bizHelper.excIds.errorPage,{message:"type: "+e})}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/storeTip/storeTip.js'});require("pages/mendian_taro/components/storeTip/storeTip.js");