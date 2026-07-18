$gwx_XC_79=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_79 || [];
function gz$gwx_XC_79_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_79_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_79_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_79_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'similarList']],[3,'length']])
Z([3,'similar__car'])
Z([3,'similar__title'])
Z([3,'相似推荐'])
Z([3,'similar__list'])
Z([[7],[3,'similarList']])
Z([3,'index'])
Z([3,'handleSimilar'])
Z([3,'similar__item'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'similar__carimg'])
Z([[6],[[7],[3,'item']],[3,'imageurl']])
Z([3,'similar__carspecname ellipsis'])
Z([a,[[6],[[7],[3,'item']],[3,'carname']]])
Z([3,'similar__mileage'])
Z([a,[[6],[[7],[3,'item']],[3,'mileage']],[3,'万公里']])
Z([3,'similar__price'])
Z([a,[[6],[[7],[3,'item']],[3,'price']],[3,'万']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'cxctype']],[1,0]])
Z([3,'similar__tag'])
Z([3,'90天回购保障'])
Z([3,'similar__tag__top1'])
Z([3,'https://z.autoimg.cn/miniprogram_service/wxapp/use-car/chengxin.png'])
Z([[2,'&&'],[[2,'<='],[[6],[[7],[3,'item']],[3,'cxctype']],[1,0]],[[6],[[7],[3,'item']],[3,'follow']]])
Z([3,'similar__tag__top'])
Z([a,[[6],[[7],[3,'item']],[3,'followcount']]])
Z([3,'similar__checked'])
Z([a,[3,'https://z.autoimg.cn/miniprogram_service/wxapp/car/inquiry/check'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'checked']],[1,'2'],[1,'0']],[3,'.png']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_79_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_79_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_79=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_79=true;
var x=['./component/usedcar-inquiry/similar-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_79_1()
var o6CC=_v()
_(r,o6CC)
if(_oz(z,0,e,s,gg)){o6CC.wxVkey=1
var c7CC=_n('view')
_rz(z,c7CC,'class',1,e,s,gg)
var o8CC=_n('view')
_rz(z,o8CC,'class',2,e,s,gg)
var l9CC=_oz(z,3,e,s,gg)
_(o8CC,l9CC)
_(c7CC,o8CC)
var a0CC=_n('scroll-view')
a0CC.attr['scrollX']=true
var tADC=_n('view')
_rz(z,tADC,'class',4,e,s,gg)
var eBDC=_v()
_(tADC,eBDC)
var bCDC=function(xEDC,oDDC,oFDC,gg){
var cHDC=_mz(z,'view',['bindtap',7,'class',1,'data-index',2,'data-item',3],[],xEDC,oDDC,gg)
var cKDC=_mz(z,'image',['class',11,'src',1],[],xEDC,oDDC,gg)
_(cHDC,cKDC)
var oLDC=_n('view')
_rz(z,oLDC,'class',13,xEDC,oDDC,gg)
var lMDC=_oz(z,14,xEDC,oDDC,gg)
_(oLDC,lMDC)
_(cHDC,oLDC)
var aNDC=_n('view')
_rz(z,aNDC,'class',15,xEDC,oDDC,gg)
var tODC=_oz(z,16,xEDC,oDDC,gg)
_(aNDC,tODC)
_(cHDC,aNDC)
var ePDC=_n('view')
_rz(z,ePDC,'class',17,xEDC,oDDC,gg)
var bQDC=_oz(z,18,xEDC,oDDC,gg)
_(ePDC,bQDC)
_(cHDC,ePDC)
var hIDC=_v()
_(cHDC,hIDC)
if(_oz(z,19,xEDC,oDDC,gg)){hIDC.wxVkey=1
var oRDC=_n('view')
_rz(z,oRDC,'class',20,xEDC,oDDC,gg)
var xSDC=_oz(z,21,xEDC,oDDC,gg)
_(oRDC,xSDC)
_(hIDC,oRDC)
var oTDC=_mz(z,'image',['class',22,'src',1],[],xEDC,oDDC,gg)
_(hIDC,oTDC)
}
var oJDC=_v()
_(cHDC,oJDC)
if(_oz(z,24,xEDC,oDDC,gg)){oJDC.wxVkey=1
var fUDC=_n('view')
_rz(z,fUDC,'class',25,xEDC,oDDC,gg)
var cVDC=_oz(z,26,xEDC,oDDC,gg)
_(fUDC,cVDC)
_(oJDC,fUDC)
}
var hWDC=_mz(z,'image',['class',27,'src',1],[],xEDC,oDDC,gg)
_(cHDC,hWDC)
hIDC.wxXCkey=1
oJDC.wxXCkey=1
_(oFDC,cHDC)
return oFDC
}
eBDC.wxXCkey=2
_2z(z,5,bCDC,e,s,gg,eBDC,'item','index','index')
_(a0CC,tADC)
_(c7CC,a0CC)
_(o6CC,c7CC)
}
o6CC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_79";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_79();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/usedcar-inquiry/similar-list/index.wxml'] = [$gwx_XC_79, './component/usedcar-inquiry/similar-list/index.wxml'];else __wxAppCode__['component/usedcar-inquiry/similar-list/index.wxml'] = $gwx_XC_79( './component/usedcar-inquiry/similar-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['component/usedcar-inquiry/similar-list/index.wxss'] = setCssToHead([".",[1],"ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"similar__title{font-size:",[0,32],";line-height:",[0,44],";padding:",[0,22]," 0 ",[0,30],"}\n.",[1],"similar__list{-webkit-align-items:center;align-items:center;max-width:100%}\n.",[1],"similar__item,.",[1],"similar__list{display:-webkit-flex;display:flex}\n.",[1],"similar__item{-webkit-flex-direction:column;flex-direction:column;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,326],";margin-right:",[0,16],";position:relative;width:",[0,244],"}\n.",[1],"similar__item :last-child{margin-right:0}\n.",[1],"similar__carimg{border-radius:",[0,6],";height:",[0,184],";width:100%}\n.",[1],"similar__carspecname{color:#111e36;font-size:",[0,22],";font-weight:600;line-height:",[0,36],";margin-bottom:",[0,4],";margin-top:",[0,8],"}\n.",[1],"similar__mileage{color:#828ca0;font-size:",[0,22],";margin-bottom:",[0,4],"}\n.",[1],"similar__price{color:#ff6903;font-size:",[0,24],";font-weight:600;line-height:",[0,34],";margin-bottom:",[0,8],"}\n.",[1],"similar__tag{-webkit-align-items:center;align-items:center;background-image:linear-gradient(180deg,#ffecdd,#dbb493);border-radius:",[0,6]," 0 6px 0;display:inline-block;display:-webkit-flex;display:flex;font-size:",[0,16],";height:",[0,28],";-webkit-justify-content:center;justify-content:center;width:",[0,116],"}\n.",[1],"similar__tag__top{background-image:linear-gradient(-89deg,#09f,#08f);color:#fff;font-size:",[0,22],";padding:",[0,4]," ",[0,8],"}\n.",[1],"similar__tag__top,.",[1],"similar__tag__top1{border-radius:",[0,8]," 0 ",[0,8]," 0;left:0;position:absolute;top:0}\n.",[1],"similar__tag__top1{height:",[0,32],";width:",[0,104],"}\n.",[1],"similar__checked{border-radius:50%;bottom:",[0,60],";height:",[0,36],";position:absolute;right:",[0,16],";width:",[0,36],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./component/usedcar-inquiry/similar-list/index.wxss:1:463)",{path:"./component/usedcar-inquiry/similar-list/index.wxss"});
}