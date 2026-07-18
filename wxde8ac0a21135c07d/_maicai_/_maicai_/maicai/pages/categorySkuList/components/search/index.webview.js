$gwx61_XC_103=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_103 || [];
function gz$gwx61_XC_103_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_103_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_103_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_103_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-area'])
Z([3,'onGoSearch'])
Z([3,'input-container'])
Z([3,'search'])
Z([3,'scaleToFill'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/list-search-icon.737f96.png'])
Z([3,'search-text'])
Z([a,[[2,'||'],[[6],[[7],[3,'search']],[3,'showText']],[1,'搜索']]])
Z([[7],[3,'showCartIcon']])
Z([3,'cart-icon-wrap'])
Z([3,'onGoCart'])
Z([3,'cart-icon'])
Z(z[4])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/list-search-cart-icon.d4ef0b.png'])
Z([[2,'>'],[[7],[3,'cartSkuNum']],[1,0]])
Z([3,'cart-number'])
Z([[2,'?:'],[[2,'>'],[[7],[3,'cartSkuNum']],[1,10]],[[2,'?:'],[[2,'>'],[[7],[3,'cartSkuNum']],[1,99]],[1,'border-radius: 18rpx;right: -20rpx;'],[1,'border-radius: 18rpx;']],[1,'']])
Z([a,[[2,'?:'],[[2,'>'],[[7],[3,'cartSkuNum']],[1,99]],[1,'99+'],[[7],[3,'cartSkuNum']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_103_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_103_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_103=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_103=true;
var x=['./maicai/pages/categorySkuList/components/search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_103_1()
var cEQC=_n('view')
_rz(z,cEQC,'class',0,e,s,gg)
var lGQC=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var aHQC=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(lGQC,aHQC)
var tIQC=_n('view')
_rz(z,tIQC,'class',6,e,s,gg)
var eJQC=_oz(z,7,e,s,gg)
_(tIQC,eJQC)
_(lGQC,tIQC)
_(cEQC,lGQC)
var oFQC=_v()
_(cEQC,oFQC)
if(_oz(z,8,e,s,gg)){oFQC.wxVkey=1
var bKQC=_n('view')
_rz(z,bKQC,'class',9,e,s,gg)
var xMQC=_mz(z,'image',['bind:tap',10,'class',1,'mode',2,'src',3],[],e,s,gg)
_(bKQC,xMQC)
var oLQC=_v()
_(bKQC,oLQC)
if(_oz(z,14,e,s,gg)){oLQC.wxVkey=1
var oNQC=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var fOQC=_oz(z,17,e,s,gg)
_(oNQC,fOQC)
_(oLQC,oNQC)
}
oLQC.wxXCkey=1
_(oFQC,bKQC)
}
oFQC.wxXCkey=1
oFQC.wxXCkey=3
_(r,cEQC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_103";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_103();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/pages/categorySkuList/components/search/index.wxml'] = [$gwx61_XC_103, './maicai/pages/categorySkuList/components/search/index.wxml'];else __wxAppCode__['maicai/pages/categorySkuList/components/search/index.wxml'] = $gwx61_XC_103( './maicai/pages/categorySkuList/components/search/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['maicai/pages/categorySkuList/components/search/index.wxss'] = setCssToHead([".",[1],"search-area{width:",[0,750],"}\n.",[1],"input-container,.",[1],"search-area{align-items:center;display:flex;justify-content:flex-start}\n.",[1],"input-container{background:#fff;border-radius:",[0,24],";box-shadow:none;box-sizing:border-box;flex:1;height:",[0,68],";margin:0 ",[0,24],"}\n.",[1],"input-container .",[1],"search{height:",[0,30],";margin:",[0,0]," ",[0,8]," ",[0,0]," ",[0,24],";width:",[0,30],"}\n.",[1],"input-container .",[1],"search-text{color:rgba(0,0,0,.48);font-family:PingFangSC-Regular;font-size:",[0,28],";line-height:",[0,40],";margin-right:",[0,24],";max-width:",[0,574],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"cart-icon-wrap{align-items:center;display:flex;justify-content:center;margin-right:",[0,24],";position:relative}\n.",[1],"cart-icon-wrap,.",[1],"cart-icon-wrap .",[1],"cart-icon{height:",[0,42],";width:",[0,42],"}\n.",[1],"cart-icon-wrap .",[1],"cart-number{align-items:center;background:#ff1929;border-radius:50%;box-sizing:border-box;color:#fff;display:flex;font-family:SFProDisplay-Medium;font-size:",[0,24],";height:",[0,36],";justify-content:center;letter-spacing:0;line-height:",[0,36],";max-width:",[0,61],";min-width:",[0,36],";padding:",[0,1]," ",[0,8],";position:absolute;right:",[0,-16],";top:",[0,-16],"}\n",],undefined,{path:"./maicai/pages/categorySkuList/components/search/index.wxss"});
}