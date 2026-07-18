$gwx61_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_18 || [];
function gz$gwx61_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-tab-bar-container '],[[2,'?:'],[[7],[3,'isIpx']],[1,'fix-ipx'],[1,'']]])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'switchTab'])
Z([3,'tab-bar-item'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'pagePath']])
Z([3,'tab-bar-item-image-container'])
Z([3,'tab-bar-item-image'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'selected']],[[7],[3,'index']]],[[6],[[7],[3,'item']],[3,'selectedIconPath']],[[6],[[7],[3,'item']],[3,'iconPath']]])
Z([[2,'==='],[[7],[3,'index']],[1,2]])
Z([[2,'&&'],[[2,'>'],[[7],[3,'cartSkuNum']],[1,0]],[[2,'<='],[[7],[3,'cartSkuNum']],[1,999]]])
Z([3,'added-cart-count'])
Z([a,[[7],[3,'cartSkuNum']]])
Z([[2,'>'],[[7],[3,'cartSkuNum']],[1,999]])
Z([3,'more-than-999-icon'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/sku_detail_more_than_999_icon.fd6baf.png'])
Z([3,'tab-bar-item-text'])
Z([a,[3,'color: '],[[2,'?:'],[[2,'==='],[[7],[3,'selected']],[[7],[3,'index']]],[[7],[3,'selectedColor']],[[7],[3,'color']]]])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_18=true;
var x=['./maicai/components/customTabBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_18_1()
var lSN=_n('view')
_rz(z,lSN,'class',0,e,s,gg)
var aTN=_v()
_(lSN,aTN)
var tUN=function(bWN,eVN,oXN,gg){
var oZN=_mz(z,'view',['bindtap',3,'class',1,'data-index',2,'data-path',3],[],bWN,eVN,gg)
var f1N=_n('view')
_rz(z,f1N,'class',7,bWN,eVN,gg)
var h3N=_mz(z,'image',['class',8,'src',1],[],bWN,eVN,gg)
_(f1N,h3N)
var c2N=_v()
_(f1N,c2N)
if(_oz(z,10,bWN,eVN,gg)){c2N.wxVkey=1
var o4N=_v()
_(c2N,o4N)
if(_oz(z,11,bWN,eVN,gg)){o4N.wxVkey=1
var c5N=_n('view')
_rz(z,c5N,'class',12,bWN,eVN,gg)
var o6N=_oz(z,13,bWN,eVN,gg)
_(c5N,o6N)
_(o4N,c5N)
}
else if(_oz(z,14,bWN,eVN,gg)){o4N.wxVkey=2
var l7N=_mz(z,'image',['class',15,'src',1],[],bWN,eVN,gg)
_(o4N,l7N)
}
o4N.wxXCkey=1
o4N.wxXCkey=3
}
c2N.wxXCkey=1
c2N.wxXCkey=3
_(oZN,f1N)
var a8N=_mz(z,'view',['class',17,'style',1],[],bWN,eVN,gg)
var t9N=_oz(z,19,bWN,eVN,gg)
_(a8N,t9N)
_(oZN,a8N)
_(oXN,oZN)
return oXN
}
aTN.wxXCkey=4
_2z(z,1,tUN,e,s,gg,aTN,'item','index','index')
_(r,lSN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/components/customTabBar/index.wxml'] = [$gwx61_XC_18, './maicai/components/customTabBar/index.wxml'];else __wxAppCode__['maicai/components/customTabBar/index.wxml'] = $gwx61_XC_18( './maicai/components/customTabBar/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['maicai/components/customTabBar/index.wxss'] = setCssToHead([".",[1],"custom-tab-bar-container{background:#fff;bottom:0;display:flex;height:",[0,98],";left:0;position:fixed;right:0;z-index:1009}\n.",[1],"custom-tab-bar-container.",[1],"fix-ipx{padding-bottom:",[0,68],"}\n.",[1],"tab-bar-item{align-items:center;display:flex;flex:1;flex-direction:column;justify-content:center;text-align:center}\n.",[1],"tab-bar-item .",[1],"tab-bar-item-image-container{font-size:0;height:",[0,48],";position:relative;width:",[0,48],"}\n.",[1],"tab-bar-item .",[1],"tab-bar-item-image{height:",[0,48],";width:",[0,48],"}\n.",[1],"tab-bar-item .",[1],"added-cart-count{background-color:#ff363f;border-radius:",[0,18.5],";box-sizing:border-box;color:#fff;display:flex;font-family:PingFangSC-Medium;font-size:",[0,24],";height:",[0,36],";justify-content:center;letter-spacing:",[0,.3],";line-height:",[0,36],";min-width:",[0,36],";padding:0 ",[0,8],";position:absolute;right:",[0,-26],";top:",[0,-4],";width:auto}\n.",[1],"tab-bar-item .",[1],"more-than-999-icon{height:",[0,36],";left:",[0,28],";position:absolute;top:",[0,-14],";width:",[0,36],"}\n.",[1],"tab-bar-item-text{font-size:",[0,24],"}\n",],undefined,{path:"./maicai/components/customTabBar/index.wxss"});
}