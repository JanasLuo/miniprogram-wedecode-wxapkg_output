$gwx62_XC_94=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_94 || [];
function gz$gwx62_XC_94_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_94_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_94_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_94_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setLocation-container'])
Z([3,'setSearchList'])
Z([3,'showCityList'])
Z([[7],[3,'cityAddress']])
Z([[7],[3,'focusin']])
Z([[7],[3,'fromTo']])
Z([3,'scrollView'])
Z([[2,'>'],[[6],[[7],[3,'dataList']],[3,'length']],[1,0]])
Z([1,true])
Z([[7],[3,'reloadCurrentAddress']])
Z([[7],[3,'addressId']])
Z([[7],[3,'reloadMyAddress']])
Z([[7],[3,'requestSource']])
Z(z[3])
Z([[7],[3,'dataList']])
Z([[7],[3,'showSearchList']])
Z([3,'onCitySelect'])
Z([[7],[3,'defaultCity']])
Z([[7],[3,'showCityListView']])
Z([3,'addNewAddress'])
Z([3,'bottomBtn'])
Z([3,'bottomBtnContent'])
Z([3,'addpic'])
Z([3,'scaleToFill'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/subPackages/location/images/add_address.cfb77c.png'])
Z([3,'新增地址'])
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_94_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_94_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_94=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_94=true;
var x=['./maicai-sub-1/subPackages/location/pages/setLocation/index.wxml','../../../../pages/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_94_1()
var fQ3C=_n('view')
_rz(z,fQ3C,'class',0,e,s,gg)
var cR3C=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,fQ3C,gg);
var hS3C=_mz(z,'search-bar',['bindsetSearchList',1,'bindshowCityList',1,'cityAddress',2,'focusin',3,'fromTo',4],[],e,s,gg)
_(fQ3C,hS3C)
var oT3C=_mz(z,'scroll-view',['class',6,'hidden',1,'scrollY',2],[],e,s,gg)
var cU3C=_n('current-address')
_rz(z,cU3C,'reload',9,e,s,gg)
_(oT3C,cU3C)
var oV3C=_mz(z,'my-address',['homeAddressId',10,'reload',1,'requestSource',2],[],e,s,gg)
_(oT3C,oV3C)
var lW3C=_n('near-address')
_rz(z,lW3C,'defaultAddress',13,e,s,gg)
_(oT3C,lW3C)
_(fQ3C,oT3C)
var aX3C=_mz(z,'search-list',['addressList',14,'showSearchList',1],[],e,s,gg)
_(fQ3C,aX3C)
var tY3C=_mz(z,'city-selector',['bindcitySelect',16,'defaultCity',1,'isShow',2],[],e,s,gg)
_(fQ3C,tY3C)
var eZ3C=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var b13C=_n('view')
_rz(z,b13C,'class',21,e,s,gg)
var o23C=_mz(z,'image',['class',22,'mode',1,'src',2],[],e,s,gg)
_(b13C,o23C)
var x33C=_oz(z,25,e,s,gg)
_(b13C,x33C)
_(eZ3C,b13C)
_(fQ3C,eZ3C)
cR3C.pop()
_(r,fQ3C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_94";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_94();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai-sub-1/subPackages/location/pages/setLocation/index.wxml'] = [$gwx62_XC_94, './maicai-sub-1/subPackages/location/pages/setLocation/index.wxml'];else __wxAppCode__['maicai-sub-1/subPackages/location/pages/setLocation/index.wxml'] = $gwx62_XC_94( './maicai-sub-1/subPackages/location/pages/setLocation/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['maicai-sub-1/subPackages/location/pages/setLocation/index.wxss'] = setCssToHead([[2,"./maicai-sub-1/app.wxss"],"body{background:#f5f5f7;height:100%;width:100%}\n.",[1],"scrollView{box-sizing:border-box;height:100%;padding-bottom:",[0,140],";padding-top:",[0,154],"}\n.",[1],"bottomBtn{background:#fff;border-top:",[0,1]," solid #eee;bottom:0;font-size:",[0,32],";height:",[0,110],";left:0;line-height:",[0,110],";position:fixed;text-align:center;width:100%}\n.",[1],"bottomBtn,.",[1],"bottomBtn .",[1],"bottomBtnContent{align-items:center;display:flex;justify-content:center}\n.",[1],"bottomBtn .",[1],"bottomBtnContent{background-color:initial;background-image:linear-gradient(90deg,#49d12e,#14c732);border-radius:",[0,40],";color:#fff;height:",[0,80],";width:",[0,690],"}\n.",[1],"bottomBtn .",[1],"bottomBtnContent .",[1],"addpic{display:inline-block;height:",[0,42],";margin-right:",[0,20],";width:",[0,42],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./maicai-sub-1/subPackages/location/pages/setLocation/index.wxss:1:1)",{path:"./maicai-sub-1/subPackages/location/pages/setLocation/index.wxss"});
}