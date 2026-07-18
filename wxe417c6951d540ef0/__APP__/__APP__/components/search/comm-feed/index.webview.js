$gwx_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_6 || [];
function gz$gwx_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'components-mix-feed'])
Z([[2,'&&'],[[7],[3,'feedData']],[[2,'>'],[[6],[[7],[3,'feedData']],[3,'length']],[1,0]]])
Z([a,[3,'feed '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'feedData']],[3,'length']],[[2,'<='],[[6],[[7],[3,'feedData']],[3,'length']],[1,4]]],[1,'cls-comm-feed-height'],[1,'']],[3,' '],[[2,'?:'],[[2,'=='],[[7],[3,'isEnd']],[1,1]],[1,'cls-comm-feed-height-auto'],[1,'']]])
Z([1,1])
Z([3,'feed-odd'])
Z([[7],[3,'feedData']])
Z([3,'index'])
Z([[2,'=='],[[2,'%'],[[7],[3,'index']],[1,2]],[1,0]])
Z([3,'feed-item'])
Z([3,'feed-even'])
Z(z[5])
Z(z[6])
Z([[2,'!='],[[2,'%'],[[7],[3,'index']],[1,2]],[1,0]])
Z(z[8])
Z([[2,'=='],[[7],[3,'isEnd']],[1,1]])
Z([3,'cls-no-more'])
Z([3,'cls-text'])
Z([3,'抱歉，木有更多商品啦'])
Z([[2,'=='],[[7],[3,'showNoMore']],[1,1]])
Z(z[15])
Z(z[16])
Z([3,'没有查询到商品'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_6=true;
var x=['./components/search/comm-feed/index.wxml','item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_6_1()
var bCF=_n('view')
_rz(z,bCF,'class',0,e,s,gg)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,1,e,s,gg)){oDF.wxVkey=1
var oFF=_mz(z,'view',['class',2,'data-skuId',1],[],e,s,gg)
var fGF=_n('view')
_rz(z,fGF,'class',4,e,s,gg)
var cHF=_v()
_(fGF,cHF)
var hIF=function(cKF,oJF,oLF,gg){
var aNF=_v()
_(oLF,aNF)
if(_oz(z,7,cKF,oJF,gg)){aNF.wxVkey=1
var tOF=_n('view')
_rz(z,tOF,'class',8,cKF,oJF,gg)
var ePF=e_[x[0]].j
_ic(x[1],e_,x[0],cKF,oJF,tOF,gg);
ePF.pop()
_(aNF,tOF)
}
aNF.wxXCkey=1
return oLF
}
cHF.wxXCkey=2
_2z(z,5,hIF,e,s,gg,cHF,'item','index','index')
_(oFF,fGF)
var bQF=_n('view')
_rz(z,bQF,'class',9,e,s,gg)
var oRF=_v()
_(bQF,oRF)
var xSF=function(fUF,oTF,cVF,gg){
var oXF=_v()
_(cVF,oXF)
if(_oz(z,12,fUF,oTF,gg)){oXF.wxVkey=1
var cYF=_n('view')
_rz(z,cYF,'class',13,fUF,oTF,gg)
var oZF=e_[x[0]].j
_ic(x[1],e_,x[0],fUF,oTF,cYF,gg);
oZF.pop()
_(oXF,cYF)
}
oXF.wxXCkey=1
return cVF
}
oRF.wxXCkey=2
_2z(z,10,xSF,e,s,gg,oRF,'item','index','index')
_(oFF,bQF)
_(oDF,oFF)
}
var xEF=_v()
_(bCF,xEF)
if(_oz(z,14,e,s,gg)){xEF.wxVkey=1
var l1F=_n('view')
_rz(z,l1F,'class',15,e,s,gg)
var a2F=_n('text')
_rz(z,a2F,'class',16,e,s,gg)
var t3F=_oz(z,17,e,s,gg)
_(a2F,t3F)
_(l1F,a2F)
_(xEF,l1F)
}
else if(_oz(z,18,e,s,gg)){xEF.wxVkey=2
var e4F=_n('view')
_rz(z,e4F,'class',19,e,s,gg)
var b5F=_n('text')
_rz(z,b5F,'class',20,e,s,gg)
var o6F=_oz(z,21,e,s,gg)
_(b5F,o6F)
_(e4F,b5F)
_(xEF,e4F)
}
oDF.wxXCkey=1
xEF.wxXCkey=1
_(r,bCF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/search/comm-feed/index.wxml'] = [$gwx_XC_6, './components/search/comm-feed/index.wxml'];else __wxAppCode__['components/search/comm-feed/index.wxml'] = $gwx_XC_6( './components/search/comm-feed/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/search/comm-feed/index.wxss'] = setCssToHead([".",[1],"components-mix-feed{background-color:#f5f5f5;padding-bottom:",[0,160],";width:100%}\n.",[1],"cls-comm-feed-height{height:",[0,1200],"}\n.",[1],"cls-comm-feed-height-auto{height:auto}\n.",[1],"feed{box-sizing:border-box;display:flex;justify-content:space-between;padding:",[0,28]," ",[0,32]," 0;width:100%}\n.",[1],"feed-even,.",[1],"feed-odd{width:",[0,336],"}\n.",[1],"feed-item{background-color:#fff;border-radius:",[0,8],";margin-bottom:",[0,24],";position:relative;width:100%}\n.",[1],"feed-item-image{height:",[0,336],";overflow:hidden;width:",[0,336],"}\n.",[1],"feed-item-image .",[1],"image{border-top-left-radius:",[0,8],";border-top-right-radius:",[0,8],";height:",[0,336],";width:100%}\n.",[1],"feed-item-info{padding:",[0,28]," ",[0,28]," ",[0,24]," ",[0,24],"}\n.",[1],"feed-item-title{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#333;display:-webkit-box;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,26],";font-weight:400;line-height:",[0,40],";margin-bottom:",[0,20],";overflow:hidden}\n.",[1],"price-unit{font-size:",[0,26],";padding-right:",[0,2],"}\n.",[1],"price-integer,.",[1],"price-unit{color:#ef4034;font-family:UDC104-Bold;font-weight:700}\n.",[1],"price-integer{font-size:",[0,36],"}\n.",[1],"price-decimal{color:#ef4034;font-family:UDC104-Bold;font-size:",[0,26],";font-weight:700;padding-right:",[0,4],"}\n.",[1],"cls-coupon-tags{align-items:center;display:flex;margin-bottom:",[0,16],"}\n.",[1],"cls-coupon-tags .",[1],"cls-coupon-bg{border:",[0,1]," solid #ff8373;border-radius:",[0,6],";color:#f2270c;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,20],";font-weight:400;height:",[0,28],";line-height:",[0,28],";margin-right:",[0,8],";padding:0 ",[0,14],";position:relative;text-align:center;word-break:keep-all}\n.",[1],"cls-coupon-tags .",[1],"cls-coupon-bg::before{border-radius:50%;left:",[0,-3],";transform:rotate(40deg)}\n.",[1],"cls-coupon-tags .",[1],"cls-coupon-bg::after,.",[1],"cls-coupon-tags .",[1],"cls-coupon-bg::before{background:#fff;border-right:",[0,1]," solid #ff8373;border-top:",[0,1]," solid #ff8373;content:\x22\x22;height:",[0,10],";position:absolute;top:",[0,9],";width:",[0,10],"}\n.",[1],"cls-coupon-tags .",[1],"cls-coupon-bg::after{border-radius:100%;right:",[0,-3],";transform:rotate(225deg)}\n.",[1],"feed-item-tags-home{display:flex}\n.",[1],"feed-item-tags-home .",[1],"cls-coupon-feed-item-tag{align-items:center;border:",[0,1]," solid #ef4034;border-radius:",[0,6],";color:#ef4034;display:flex;font-family:PingFangSC-Medium,PingFang SC;font-size:",[0,20],";font-weight:500;height:",[0,28],";justify-content:center;margin-right:",[0,8],";padding:0 ",[0,4],"}\n.",[1],"cls-price-blank{height:",[0,40],"}\n.",[1],"cls-buy-btn{background-image:url(\x22https://m.360buyimg.com/jrqb/jfs/t1/144047/32/3082/15983/5f111aa4Eac65ef6e/8a5758c8dfcbc5c2.png\x22);background-repeat:no-repeat;background-size:100% 100%;border-radius:50%;bottom:",[0,26],";box-shadow:0 4px 10px 0 rgba(255,52,49,.3);height:",[0,64],";position:absolute;right:",[0,24],";width:",[0,64],"}\n.",[1],"price-text-26{color:#999;font-size:",[0,26],";position:relative}\n.",[1],"price-text-26::before{background:#999;content:\x22 \x22;height:",[0,2],";left:0;position:absolute;top:50%;-webkit-transform:rotate(-8deg);transform:rotate(-8deg);width:100%}\n.",[1],"price-text{color:#999;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,20],";font-weight:400;padding-right:",[0,10],"}\n.",[1],"price-text-24{font-size:",[0,24],"}\n.",[1],"feed-item-tag{border:",[0,1]," solid #ef4034;border-radius:",[0,10],";color:#ef4034;display:inline-block;font-family:PingFangSC-Medium,PingFang SC;font-size:",[0,20],";font-weight:500;margin-right:",[0,10],";padding:0 ",[0,4],"}\n.",[1],"feed-item-self-buy{background-color:#ef4034;color:#fff}\n.",[1],"feed-item-self-buy,.",[1],"feed-item-share-earn{border-radius:",[0,4],";display:inline-block;font-family:PingFangSC-Medium,PingFang SC;font-size:",[0,24],";font-weight:500;margin-top:",[0,10],";padding:",[0,2]," ",[0,8],"}\n.",[1],"feed-item-share-earn{background-color:#fff0f0;color:#ef4034}\n.",[1],"cls-no-more{color:#999;display:flex;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,28],";font-weight:400;justify-content:center;line-height:",[0,40],";padding-top:",[0,32],";position:relative}\n.",[1],"cls-no-more\x3e.",[1],"cls-text{align-items:center;display:flex;position:relative}\n.",[1],"cls-no-more\x3e.",[1],"cls-text::before{left:",[0,-40],"}\n.",[1],"cls-no-more\x3e.",[1],"cls-text::after,.",[1],"cls-no-more\x3e.",[1],"cls-text::before{background:#d8d8d8;content:\x22\x22;height:",[0,2],";position:absolute;width:",[0,32],"}\n.",[1],"cls-no-more\x3e.",[1],"cls-text::after{right:",[0,-40],"}\n.",[1],"price-integer-student{color:#0ed57d;display:flex;flex-direction:row;font-family:UDC104-Bold;font-size:",[0,26],";font-weight:700;line-height:",[0,31],";position:relative}\n.",[1],"price-integer-student::after{background:#f4fff2;border:1px solid #60e6b2;border-radius:",[0,2],";content:\x22学生价\x22;display:block;font-family:PingFangSC-Regular;font-size:",[0,16],";height:",[0,24],";line-height:",[0,26],";margin-left:",[0,8],";position:relative;text-align:center;width:",[0,56],"}\n.",[1],"feed-item-info.",[1],"interest{position:relative}\n.",[1],"feed-item-info.",[1],"interest .",[1],"feed-item-title\x3ewx-view{background:#ef4034;border-radius:",[0,4],";box-sizing:border-box;color:#fff;display:inline;font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:500;line-height:",[0,36],";margin-right:",[0,15],";padding:",[0,3]," ",[0,8],"}\n.",[1],"feed-item-info.",[1],"interest .",[1],"stages wx-view{color:#ef4034;display:inline;font-family:UDC104;font-size:",[0,36],";font-weight:700;height:",[0,43],";margin-right:",[0,4],"}\n.",[1],"feed-item-info.",[1],"interest .",[1],"stages wx-view:last-of-type,.",[1],"feed-item-info.",[1],"interest .",[1],"total-price{color:#999;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:500}\n.",[1],"feed-item-info.",[1],"interest .",[1],"total-price{line-height:",[0,33],";margin-top:",[0,4],"}\n.",[1],"feed-item-info.",[1],"interest .",[1],"more{background:url(\x22https://m.360buyimg.com/jrqb/jfs/t1/215136/16/6075/344/61a47b36E44968080/097c320070dd9c47.png\x22) no-repeat;background-size:100% 100%;bottom:",[0,16],";height:",[0,48],";position:absolute;right:",[0,28],";width:",[0,48],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/search/comm-feed/index.wxss:1:4794)",{path:"./components/search/comm-feed/index.wxss"});
}