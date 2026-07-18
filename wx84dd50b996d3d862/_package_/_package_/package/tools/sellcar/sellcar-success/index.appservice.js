$gwx5_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_47 || [];
function gz$gwx5_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sellingcar-detail'])
Z([a,[3,'padding-top: '],[[7],[3,'navigationBarHeight']],[3,'px;']])
Z([1,true])
Z([[6],[[7],[3,'navData']],[3,'background']])
Z(z[2])
Z([[6],[[7],[3,'navData']],[3,'theme']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'buyNum']],[[7],[3,'buyNum']]],[[2,'&&'],[[7],[3,'frateInfo']],[[6],[[7],[3,'frateInfo']],[3,'year']]]])
Z([[2,'&&'],[[7],[3,'carcaluationInfo']],[[6],[[7],[3,'carcaluationInfo']],[3,'seriesname']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_47=true;
var x=['./package/tools/sellcar/sellcar-success/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_47_1()
var a4K=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var b7K=_mz(z,'app-navigation',['back',2,'background',1,'home',2,'iconTheme',3],[],e,s,gg)
_(a4K,b7K)
var t5K=_v()
_(a4K,t5K)
if(_oz(z,6,e,s,gg)){t5K.wxVkey=1
}
var e6K=_v()
_(a4K,e6K)
if(_oz(z,7,e,s,gg)){e6K.wxVkey=1
}
var o8K=_n('img-list')
_(a4K,o8K)
var x9K=_n('qa-list')
_(a4K,x9K)
t5K.wxXCkey=1
e6K.wxXCkey=1
_(r,a4K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/sellcar/sellcar-success/index.wxml'] = [$gwx5_XC_47, './package/tools/sellcar/sellcar-success/index.wxml'];else __wxAppCode__['package/tools/sellcar/sellcar-success/index.wxml'] = $gwx5_XC_47( './package/tools/sellcar/sellcar-success/index.wxml' );
	;__wxRoute = "package/tools/sellcar/sellcar-success/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/sellcar/sellcar-success/index.js";define("package/tools/sellcar/sellcar-success/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=i(require("../../../../requests/request.js")),r=i(require("../../../../utils/debounce.js")),n=i(require("../../../../service/user.js")),s=i(require("../../../../utils/dayjs.js"));function i(e){return e&&e.__esModule?e:{default:e}}Page({data:{navigationBarHeight:0,navData:{blackShare:"https://z.autoimg.cn/miniprogram_service/wxapp/articles/series-share.png",background:"transparent",theme:"black",color:"#000000"},cclid:0,seriesid:0,buydate:"",buyNum:0,frateInfo:null,type:0,title:"提交成功",subtitle:"稍后会有商家与您联系，您可以先去别处逛逛",carcaluationInfo:null},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_valuation_result_pv",e),this.setData({cclid:e.cclid?parseInt(e.cclid):0,buydate:e.buydate?e.buydate:0,seriesid:e.seriesid?parseInt(e.seriesid):0},(function(){t.getBaseData()}))},onReady:function(){this.setData({navigationBarHeight:getApp().globalData.navigationBarHeight})},onPageScroll:function(e){var t=e.scrollTop;t>20&&this.setData({"navData.background":"#FFFFFF"}),t<=20&&this.setData({"navData.background":"transparent"})},cancelOrderClick:(0,r.default)((function(){var e=this.data.cclid;wx.showModal({title:"确定不卖了嘛",content:"关闭后将取消检测报价特权。不如再等等，很快就会有商家接单哦~",success:function(t){t.confirm&&this.cancelFun(e)}})}),300),cancelFun:function(r){var s=this;return t(e().mark((function t(){var i,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,i=n.default.getUser(),e.next=4,a.default.sellingSetCaluationCancel({data:{_appid:"lightapp",cause:1,ucuserauth:i?i.session:"",cclid:r}});case 4:u=e.sent,s.getBaseData(),console.log(u.result),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(0),console.error(e.t0);case 12:case"end":return e.stop()}}),t,null,[[0,9]])})))()},getBaseData:function(){var r=this;return t(e().mark((function t(){var n,i,u,c,l,o,d,p,f,v;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=null,i=null,u=0,c=r.data,l=c.buydate,o=c.seriesid,d=o,e.prev=3,e.next=6,a.default.sellingGetSeriesoFrate({data:{_appid:"2sc",seriesid:d}});case 6:if(p=e.sent,f=(0,s.default)().diff(l,"year")+1,p.result){e.next=10;break}return e.abrupt("return");case 10:(i=p.result.filter((function(e){return e.year===f}))[0]).keeprateFormat="".concat((100*i.keeprate).toFixed(0),"%"),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(3),console.error(e.t0);case 17:return e.prev=17,e.next=20,a.default.sellingGetMarketQuotations({data:{_appid:"lightapp",seriesid:d}});case 20:v=e.sent,u=v.result.buynum,e.next=27;break;case 24:e.prev=24,e.t1=e.catch(17),console.error(e.t1);case 27:r.setData({buyNum:u,frateInfo:i,carcaluationInfo:n});case 28:case"end":return e.stop()}}),t,null,[[3,14],[17,24]])})))()}});
},{isPage:true,isComponent:true,currentFile:'package/tools/sellcar/sellcar-success/index.js'});require("package/tools/sellcar/sellcar-success/index.js");