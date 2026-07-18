$gwx46_XC_117=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_117 || [];
function gz$gwx46_XC_117_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_117_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_117_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_117_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'index'])
Z([[6],[[7],[3,'info']],[[6],[[7],[3,'item']],[3,'key']]])
Z([3,'item-content'])
Z([[6],[[7],[3,'item']],[3,'f']])
Z([[6],[[7],[3,'item']],[3,'isCopy']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_117_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_117_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_117=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_117=true;
var x=['./pepper/pages/order/pages/orderDetail/components/detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_117_1()
var lKFC=_v()
_(r,lKFC)
var aLFC=function(eNFC,tMFC,bOFC,gg){
var xQFC=_v()
_(bOFC,xQFC)
if(_oz(z,2,eNFC,tMFC,gg)){xQFC.wxVkey=1
var oRFC=_n('view')
_rz(z,oRFC,'class',3,eNFC,tMFC,gg)
var fSFC=_v()
_(oRFC,fSFC)
if(_oz(z,4,eNFC,tMFC,gg)){fSFC.wxVkey=1
}
var cTFC=_v()
_(oRFC,cTFC)
if(_oz(z,5,eNFC,tMFC,gg)){cTFC.wxVkey=1
}
fSFC.wxXCkey=1
cTFC.wxXCkey=1
_(xQFC,oRFC)
}
xQFC.wxXCkey=1
return bOFC
}
lKFC.wxXCkey=2
_2z(z,0,aLFC,e,s,gg,lKFC,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_117";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_117();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/order/pages/orderDetail/components/detail/index.wxml'] = [$gwx46_XC_117, './pepper/pages/order/pages/orderDetail/components/detail/index.wxml'];else __wxAppCode__['pepper/pages/order/pages/orderDetail/components/detail/index.wxml'] = $gwx46_XC_117( './pepper/pages/order/pages/orderDetail/components/detail/index.wxml' );
	;__wxRoute = "pepper/pages/order/pages/orderDetail/components/detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/order/pages/orderDetail/components/detail/index.js";define("pepper/pages/order/pages/orderDetail/components/detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../utils/platform/wxApi"),t=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0});Component({properties:{info:{type:Object,value:null},webPreviewMode:{type:Boolean,value:!1}},data:{list:[{title:"订单号",key:"orderId",isCopy:!0},{title:"手机号",key:"mobile"},{title:"下单时间",isTime:!0,key:"orderTime"},{title:"付款时间",isTime:!0,key:"payTime"},{title:"数量",key:"quantity",f:""},{title:"总价",key:"totalAmount",f:"¥",isPrice:1},{title:"优惠明细",key:"discountAmount",f:"-¥",isPrice:1},{title:"实付",key:"payAmount",f:"¥",isPrice:1}]},attached:function(){},methods:{copy:function(){var i=(this.data.info||{}).orderId;i&&(0,e.setClipboardData)({data:String(i),success:function(){t.showToast({title:"复制成功"})},fail:function(e){console.log(e)}})}}});
},{isPage:false,isComponent:true,currentFile:'pepper/pages/order/pages/orderDetail/components/detail/index.js'});require("pepper/pages/order/pages/orderDetail/components/detail/index.js");