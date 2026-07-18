$gwx14_XC_130=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_130 || [];
function gz$gwx14_XC_130_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_130_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_130_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_130_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapNavi'])
Z([3,'order'])
Z([[6],[[7],[3,'orderItemInfo']],[3,'orderId']])
Z([[6],[[7],[3,'orderItemInfo']],[3,'projectTicketId']])
Z([[6],[[7],[3,'orderItemInfo']],[3,'buyQuantity']])
Z([[7],[3,'performanceId']])
Z([[7],[3,'showId']])
Z([3,'none'])
Z([[2,'?:'],[[7],[3,'redir']],[1,'redirect'],[1,'navigate']])
Z([[2,'==='],[[7],[3,'tagType']],[1,'can']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_130_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_130_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_130=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_130=true;
var x=['./pages/showsubs/prepay-preselect/orderlist/components/orderItem/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_130_1()
var o4UB=_mz(z,'view',['bindtap',0,'class',1,'data-buy-order-id',1,'data-buy-ticket-id',2,'data-buy-ticket-num',3,'data-performance-id',4,'data-show-id',5,'hoverClass',6,'openType',7],[],e,s,gg)
var x5UB=_v()
_(o4UB,x5UB)
if(_oz(z,9,e,s,gg)){x5UB.wxVkey=1
}
x5UB.wxXCkey=1
_(r,o4UB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_130";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_130();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/prepay-preselect/orderlist/components/orderItem/index.wxml'] = [$gwx14_XC_130, './pages/showsubs/prepay-preselect/orderlist/components/orderItem/index.wxml'];else __wxAppCode__['pages/showsubs/prepay-preselect/orderlist/components/orderItem/index.wxml'] = $gwx14_XC_130( './pages/showsubs/prepay-preselect/orderlist/components/orderItem/index.wxml' );
	;__wxRoute = "pages/showsubs/prepay-preselect/orderlist/components/orderItem/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/prepay-preselect/orderlist/components/orderItem/index.js";define("pages/showsubs/prepay-preselect/orderlist/components/orderItem/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";require("../../../../../../scripts/utils").formatDate;Component({properties:{orderItemInfo:{type:Object,observer:function(e){var t=e.joinTime,r=e.seatSelectionType,a=this.getTagType(t,r);this.setData({tagType:a})}},redir:{type:Boolean},performanceId:{type:Number},areaId:{type:Number},showId:{type:Number}},data:{tagType:"done"},methods:{onTapNavi:function(e){var t=e.currentTarget.dataset,r=t.performanceId,a=t.showId,n=t.buyOrderId,o=t.buyTicketId,i=t.buyTicketNum;return"can"===this.data.tagType?this.triggerEvent("showItemClick",{performanceId:r,showId:a,buyOrderId:n,buyTicketId:o,buyTicketNum:i}):null},getTagType:function(e,t){var r="can",a="pre",n="done",o=new Date,i=new Date(e);return o>=i&&0===t?r:o<i&&0===t?a:n}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/prepay-preselect/orderlist/components/orderItem/index.js'});require("pages/showsubs/prepay-preselect/orderlist/components/orderItem/index.js");