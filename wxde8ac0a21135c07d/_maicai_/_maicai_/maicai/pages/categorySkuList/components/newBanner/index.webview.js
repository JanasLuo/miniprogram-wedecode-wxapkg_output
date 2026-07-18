$gwx61_XC_102=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_102 || [];
function gz$gwx61_XC_102_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_102_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_102_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_102_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'category-banner'])
Z([1,true])
Z([3,'changeSwiper'])
Z(z[1])
Z([3,'category-banner-swiper'])
Z([[7],[3,'currentSwiper']])
Z([3,'500'])
Z([3,'2000'])
Z([[7],[3,'newBannerList']])
Z([3,'index'])
Z([3,'category-swiper-item'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([3,'clickBanner'])
Z([3,'category-slide-image'])
Z([[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'picProperty']],[3,'mainPic']],[1,0]],[3,'url']])
Z([[9],[[9],[[8],'width',[1,'534rpx']],[[8],'height',[1,'144rpx']]],[[8],'isWithBackground',[1,true]]])
Z([[2,'>'],[[6],[[7],[3,'newBannerList']],[3,'length']],[1,1]])
Z([3,'indicators'])
Z(z[8])
Z([3,'id'])
Z([a,[3,'indicator '],[[2,'?:'],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]],[1,'indicator--active'],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_102_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_102_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_102=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_102=true;
var x=['./maicai/pages/categorySkuList/components/newBanner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_102_1()
var xUPC=_n('view')
_rz(z,xUPC,'class',0,e,s,gg)
var fWPC=_mz(z,'swiper',['autoplay',1,'bindchange',1,'circular',2,'class',3,'current',4,'duration',5,'interval',6],[],e,s,gg)
var cXPC=_v()
_(fWPC,cXPC)
var hYPC=function(c1PC,oZPC,o2PC,gg){
var a4PC=_mz(z,'swiper-item',['class',10,'data-banner',1,'idx',2],[],c1PC,oZPC,gg)
var t5PC=_mz(z,'bitc-image',['bindtap',13,'class',1,'src',2,'webpConf',3],[],c1PC,oZPC,gg)
_(a4PC,t5PC)
_(o2PC,a4PC)
return o2PC
}
cXPC.wxXCkey=4
_2z(z,8,hYPC,e,s,gg,cXPC,'item','index','index')
_(xUPC,fWPC)
var oVPC=_v()
_(xUPC,oVPC)
if(_oz(z,17,e,s,gg)){oVPC.wxVkey=1
var e6PC=_n('view')
_rz(z,e6PC,'class',18,e,s,gg)
var b7PC=_v()
_(e6PC,b7PC)
var o8PC=function(o0PC,x9PC,fAQC,gg){
var hCQC=_n('view')
_rz(z,hCQC,'class',21,o0PC,x9PC,gg)
_(fAQC,hCQC)
return fAQC
}
b7PC.wxXCkey=2
_2z(z,19,o8PC,e,s,gg,b7PC,'item','index','id')
_(oVPC,e6PC)
}
oVPC.wxXCkey=1
_(r,xUPC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_102";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_102();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/pages/categorySkuList/components/newBanner/index.wxml'] = [$gwx61_XC_102, './maicai/pages/categorySkuList/components/newBanner/index.wxml'];else __wxAppCode__['maicai/pages/categorySkuList/components/newBanner/index.wxml'] = $gwx61_XC_102( './maicai/pages/categorySkuList/components/newBanner/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['maicai/pages/categorySkuList/components/newBanner/index.wxss'] = setCssToHead([".",[1],"category-banner{background-color:#fff;box-sizing:border-box;height:",[0,170],";padding-top:",[0,20],";position:relative;transition:all .3s;width:100%}\n.",[1],"category-banner-swiper{border-radius:",[0,20],";box-shadow:0 ",[0,6]," ",[0,10]," 0 rgba(104,199,0,0);height:",[0,146],";transition:all .3s;width:100%}\n.",[1],"category-swiper-item{display:flex;justify-content:center}\n.",[1],"category-slide-image{border-radius:",[0,20],";height:",[0,144],";overflow:hidden;transition:all .3s;width:",[0,534],"}\n.",[1],"indicators{align-items:center;bottom:",[0,14],";display:flex;justify-content:center;position:absolute;width:100%;z-index:2}\n.",[1],"indicator{background-color:hsla(0,0%,100%,.6);border-radius:",[0,6],";height:",[0,6],";margin:0 ",[0,4],";width:",[0,8],"}\n.",[1],"indicator--active{background-color:#fff;border-radius:",[0,5],";width:",[0,16],"}\n",],undefined,{path:"./maicai/pages/categorySkuList/components/newBanner/index.wxss"});
}