$gwx62_XC_102=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_102 || [];
function gz$gwx62_XC_102_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_102_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_102_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_102_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'city-selector '],[[2,'?:'],[[7],[3,'isShow']],[1,'ready'],[1,'']]])
Z([3,'header-tips'])
Z([3,'header-tips-content'])
Z([3,'以下是已开通的城市'])
Z([[2,'!'],[[7],[3,'isLoading']]])
Z([3,'list'])
Z([[7],[3,'toIndex']])
Z([[6],[[7],[3,'cityList']],[3,'length']])
Z([3,'list-left'])
Z([3,'idx'])
Z([[7],[3,'cityList']])
Z([3,'index'])
Z([3,'itemIdx'])
Z([3,'city'])
Z([[6],[[7],[3,'item']],[3,'citys']])
Z([3,'cityId'])
Z([3,'select'])
Z([a,[3,'content '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'idx']],[[2,'-'],[[6],[[7],[3,'cityList']],[3,'length']],[1,1]]],[[2,'==='],[[7],[3,'itemIdx']],[[2,'-'],[[6],[[6],[[7],[3,'item']],[3,'citys']],[3,'length']],[1,1]]]],[1,'last'],[1,'']]])
Z([[7],[3,'city']])
Z([a,[[6],[[7],[3,'city']],[3,'cityName']]])
Z([[2,'==='],[[6],[[7],[3,'defaultCity']],[3,'cityId']],[[6],[[7],[3,'city']],[3,'cityId']]])
Z([3,'current-location'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/location.e52c41.png'])
Z([3,'当前定位城市'])
Z([3,'tip'])
Z([3,'更多城市正在努力开通中，敬请期待…'])
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_102_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_102_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_102=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_102=true;
var x=['./maicai-sub-1/subPackages/subPackages/location/components/citySelector/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_102_1()
var fWAD=_n('view')
_rz(z,fWAD,'class',0,e,s,gg)
var hYAD=_n('view')
_rz(z,hYAD,'class',1,e,s,gg)
var oZAD=_n('view')
_rz(z,oZAD,'class',2,e,s,gg)
var c1AD=_oz(z,3,e,s,gg)
_(oZAD,c1AD)
_(hYAD,oZAD)
_(fWAD,hYAD)
var cXAD=_v()
_(fWAD,cXAD)
if(_oz(z,4,e,s,gg)){cXAD.wxVkey=1
var o2AD=_mz(z,'scroll-view',['scrollY',-1,'class',5,'scrollIntoView',1],[],e,s,gg)
var l3AD=_v()
_(o2AD,l3AD)
if(_oz(z,7,e,s,gg)){l3AD.wxVkey=1
var a4AD=_n('view')
_rz(z,a4AD,'class',8,e,s,gg)
var t5AD=_v()
_(a4AD,t5AD)
var e6AD=function(o8AD,b7AD,x9AD,gg){
var fABD=_v()
_(x9AD,fABD)
var cBBD=function(oDBD,hCBD,cEBD,gg){
var lGBD=_mz(z,'view',['bindtap',16,'class',1,'data-city',2],[],oDBD,hCBD,gg)
var tIBD=_n('text')
var eJBD=_oz(z,19,oDBD,hCBD,gg)
_(tIBD,eJBD)
_(lGBD,tIBD)
var aHBD=_v()
_(lGBD,aHBD)
if(_oz(z,20,oDBD,hCBD,gg)){aHBD.wxVkey=1
var bKBD=_n('view')
_rz(z,bKBD,'class',21,oDBD,hCBD,gg)
var oLBD=_n('image')
_rz(z,oLBD,'src',22,oDBD,hCBD,gg)
_(bKBD,oLBD)
var xMBD=_n('text')
var oNBD=_oz(z,23,oDBD,hCBD,gg)
_(xMBD,oNBD)
_(bKBD,xMBD)
_(aHBD,bKBD)
}
aHBD.wxXCkey=1
aHBD.wxXCkey=3
_(cEBD,lGBD)
return cEBD
}
fABD.wxXCkey=4
_2z(z,14,cBBD,o8AD,b7AD,gg,fABD,'city','itemIdx','cityId')
return x9AD
}
t5AD.wxXCkey=4
_2z(z,10,e6AD,e,s,gg,t5AD,'item','idx','index')
_(l3AD,a4AD)
}
var fOBD=_n('view')
_rz(z,fOBD,'class',24,e,s,gg)
var cPBD=_oz(z,25,e,s,gg)
_(fOBD,cPBD)
_(o2AD,fOBD)
l3AD.wxXCkey=1
l3AD.wxXCkey=3
_(cXAD,o2AD)
}
cXAD.wxXCkey=1
cXAD.wxXCkey=3
_(r,fWAD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_102";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_102();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai-sub-1/subPackages/subPackages/location/components/citySelector/index.wxml'] = [$gwx62_XC_102, './maicai-sub-1/subPackages/subPackages/location/components/citySelector/index.wxml'];else __wxAppCode__['maicai-sub-1/subPackages/subPackages/location/components/citySelector/index.wxml'] = $gwx62_XC_102( './maicai-sub-1/subPackages/subPackages/location/components/citySelector/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['maicai-sub-1/subPackages/subPackages/location/components/citySelector/index.wxss'] = setCssToHead([".",[1],"city-selector{background:#fff;background-color:#f5f5f5;bottom:0;left:0;position:fixed;right:0;top:",[0,86],";transform:translateY(-200%);transition:all .3s;width:100%;z-index:3}\n.",[1],"city-selector.",[1],"ready{transform:translateY(0)}\n.",[1],"city-selector .",[1],"header-tips{color:#999;font-family:PingFangSC-Regular;font-size:",[0,28],";height:",[0,86],";letter-spacing:-.68px;position:relative}\n.",[1],"city-selector .",[1],"header-tips .",[1],"header-tips-content{left:",[0,30],";position:absolute;top:",[0,30],"}\n.",[1],"city-selector .",[1],"city-now{display:flex;font-family:PingFangSC-Regular;font-size:",[0,28],";height:",[0,100],";letter-spacing:",[0,-.68],";line-height:",[0,100],";padding-left:",[0,30],"}\n.",[1],"city-selector .",[1],"city-now .",[1],"city{color:#121924;margin-right:",[0,30],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,85],"}\n.",[1],"city-selector .",[1],"city-now .",[1],"instruction{color:#999}\n.",[1],"city-selector .",[1],"list{-webkit-overflow-scrolling:touch;bottom:0;font-family:PingFangSC-Regular;left:0;letter-spacing:0;overflow:scroll;position:absolute;right:0;top:",[0,94],"}\n.",[1],"city-selector .",[1],"list .",[1],"list-left{background:#fff;width:100%}\n.",[1],"city-selector .",[1],"list .",[1],"list-left .",[1],"content{align-items:center;background:#fff;border:solid #eee;border-width:0 0 ",[0,1],";color:#121924;display:block;display:flex;font-size:",[0,28],";justify-content:space-between;line-height:",[0,100],";margin:0 ",[0,30],";min-height:",[0,100],";position:relative}\n.",[1],"city-selector .",[1],"list .",[1],"list-left .",[1],"content.",[1],"last{border-bottom-width:0}\n.",[1],"city-selector .",[1],"list .",[1],"list-left .",[1],"content .",[1],"current-location{align-items:center;color:#999;display:flex;font-family:PingFangSC-Regular;font-size:",[0,28],";letter-spacing:-.68px}\n.",[1],"city-selector .",[1],"list .",[1],"list-left .",[1],"content .",[1],"current-location wx-image{height:",[0,32],";margin-right:",[0,10],";width:",[0,32],"}\n.",[1],"city-selector .",[1],"list .",[1],"no_data{font-size:",[0,32],";line-height:",[0,32],";margin-top:",[0,20],"}\n.",[1],"city-selector .",[1],"list .",[1],"no_data,.",[1],"city-selector .",[1],"list .",[1],"tip{color:#999;font-family:PingFangSC-Regular;letter-spacing:0;text-align:center}\n.",[1],"city-selector .",[1],"list .",[1],"tip{font-size:",[0,28],";line-height:",[0,28],";margin-top:",[0,40],"}\n.",[1],"city-selector .",[1],"select-zone{position:relative}\n.",[1],"city-selector .",[1],"list-right{color:#666;font-family:PingFangSC-Medium;font-size:",[0,20],";letter-spacing:0;line-height:",[0,32],";overflow:hidden;position:absolute;right:",[0,6],";text-align:center;top:100px;width:",[0,20],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./maicai-sub-1/subPackages/subPackages/location/components/citySelector/index.wxss:1:1589)",{path:"./maicai-sub-1/subPackages/subPackages/location/components/citySelector/index.wxss"});
}