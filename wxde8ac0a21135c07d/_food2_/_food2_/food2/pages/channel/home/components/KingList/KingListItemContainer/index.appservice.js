$gwx54_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_22 || [];
function gz$gwx54_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-109']])
Z([[7],[3,'_d2']])
Z([[7],[3,'_d4']])
Z([[7],[3,'_d3']])
Z([[7],[3,'_d1']])
Z([[7],[3,'_d0']])
Z([[7],[3,'_d5']])
Z([[6],[[7],[3,'_d0']],[3,'id']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_22=true;
var x=['./food2/pages/channel/home/components/KingList/KingListItemContainer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_22_1()
var cCG=_v()
_(r,cCG)
if(_oz(z,0,e,s,gg)){cCG.wxVkey=1
var oDG=_mz(z,'c-ebec1c',['__tagId',1,'bubbleType',1,'cityId',2,'globalId',3,'index',4,'item',5,'requestId',6],[],e,s,gg)
_(cCG,oDG)
}
cCG.wxXCkey=1
cCG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food2/pages/channel/home/components/KingList/KingListItemContainer/index.wxml'] = [$gwx54_XC_22, './food2/pages/channel/home/components/KingList/KingListItemContainer/index.wxml'];else __wxAppCode__['food2/pages/channel/home/components/KingList/KingListItemContainer/index.wxml'] = $gwx54_XC_22( './food2/pages/channel/home/components/KingList/KingListItemContainer/index.wxml' );
	;__wxRoute = "food2/pages/channel/home/components/KingList/KingListItemContainer/index";__wxRouteBegin = true;__wxAppCurrentFile__="food2/pages/channel/home/components/KingList/KingListItemContainer/index.js";define("food2/pages/channel/home/components/KingList/KingListItemContainer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ICONS_PER_ROW=void 0;var e=require("../../../../../npm/@max/jsx2mp-runtime_1.0.11"),i=require("../../../utils/render"),t=require("../../../utils/mix/report/index.weapp");function d(e){var i,d,r,o,l=e.item,n=e.index,u=e.type,s=e.showData,a=e.items,v=e.server,p=-1,m=null!==(i=null==a?void 0:a.globalId)&&void 0!==i?i:"",_=null!==(r=null===(d=null==v?void 0:v.commonParams)||void 0===d?void 0:d.cityId)&&void 0!==r?r:-1;try{"big"===u&&void 0!==n?p=n>=0?n+1:-1:"small"===u&&void 0!==n&&(p=(null===(o=null==s?void 0:s.first)||void 0===o?void 0:o.length)?(n>=0?n:0)+5+1:n>=0?n+1:-1)}catch(e){t.owl.reportError(e,{label:"kingListItem 出错"})}this._updateChildProps("109",{item:l,index:p,bubbleType:u,globalId:m,cityId:_,requestId:null==a?void 0:a.requestId}),this._updateData({_d0:l,_d1:p,_d2:u,_d3:m,_d4:_,_d5:null==a?void 0:a.requestId}),this._updateMethods({})}exports.ICONS_PER_ROW=5;var r;r=(0,i.render)(d,"KingListItemContainer"),Component((0,e.createComponent)(r,{}));
},{isPage:false,isComponent:true,currentFile:'food2/pages/channel/home/components/KingList/KingListItemContainer/index.js'});require("food2/pages/channel/home/components/KingList/KingListItemContainer/index.js");