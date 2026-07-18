$gwx11_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_18 || [];
function gz$gwx11_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCoupon']])
Z([3,'promo-coupon'])
Z([3,'coupon-header'])
Z([3,'coupon-title'])
Z([3,'本次消费获得'])
Z([3,'coupon-body'])
Z([[7],[3,'promoCouponList']])
Z([a,[3,'coupon-item '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'promoCouponList']],[3,'length']],[1,1]],[1,'multi-cell'],[1,'single-cell']]])
Z([3,'coupon-text'])
Z([3,'coupon-name'])
Z([a,[[6],[[7],[3,'item']],[3,'deliveryCouponName']]])
Z([3,'coupon-description'])
Z([a,[[6],[[7],[3,'item']],[3,'couponGroupName']]])
Z([3,'coupon-operation'])
Z([3,'handleClickCoupon'])
Z([3,'button-text'])
Z([[7],[3,'item']])
Z([a,[3,' '],[[6],[[7],[3,'item']],[3,'buttonText']],[3,' ']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_18=true;
var x=['./gnc/components/promo-coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_18_1()
var eHN=_v()
_(r,eHN)
if(_oz(z,0,e,s,gg)){eHN.wxVkey=1
var bIN=_n('view')
_rz(z,bIN,'class',1,e,s,gg)
var oJN=_n('view')
_rz(z,oJN,'class',2,e,s,gg)
var xKN=_n('span')
_rz(z,xKN,'class',3,e,s,gg)
var oLN=_oz(z,4,e,s,gg)
_(xKN,oLN)
_(oJN,xKN)
_(bIN,oJN)
var fMN=_n('view')
_rz(z,fMN,'class',5,e,s,gg)
var cNN=_v()
_(fMN,cNN)
var hON=function(cQN,oPN,oRN,gg){
var aTN=_n('view')
_rz(z,aTN,'class',7,cQN,oPN,gg)
var tUN=_n('view')
_rz(z,tUN,'class',8,cQN,oPN,gg)
var eVN=_n('p')
_rz(z,eVN,'class',9,cQN,oPN,gg)
var bWN=_oz(z,10,cQN,oPN,gg)
_(eVN,bWN)
_(tUN,eVN)
var oXN=_n('p')
_rz(z,oXN,'class',11,cQN,oPN,gg)
var xYN=_oz(z,12,cQN,oPN,gg)
_(oXN,xYN)
_(tUN,oXN)
_(aTN,tUN)
var oZN=_n('view')
_rz(z,oZN,'class',13,cQN,oPN,gg)
var f1N=_mz(z,'button',['bindtap',14,'class',1,'data-item',2],[],cQN,oPN,gg)
var c2N=_oz(z,17,cQN,oPN,gg)
_(f1N,c2N)
_(oZN,f1N)
_(aTN,oZN)
_(oRN,aTN)
return oRN
}
cNN.wxXCkey=2
_2z(z,6,hON,e,s,gg,cNN,'item','index','')
_(bIN,fMN)
_(eHN,bIN)
}
eHN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gnc/components/promo-coupon/index.wxml'] = [$gwx11_XC_18, './gnc/components/promo-coupon/index.wxml'];else __wxAppCode__['gnc/components/promo-coupon/index.wxml'] = $gwx11_XC_18( './gnc/components/promo-coupon/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['gnc/components/promo-coupon/index.wxss'] = setCssToHead([".",[1],"promo-coupon{margin-bottom:",[0,30],"}\n.",[1],"coupon-header{display:flex;justify-content:center}\n.",[1],"coupon-title{color:#646464;font-size:",[0,26],";font-weight:400;position:relative;text-align:center}\n.",[1],"coupon-title::after,.",[1],"coupon-title::before{background:linear-gradient(90deg,hsla(0,0%,93%,0),#bbb);content:\x22 \x22;height:",[0,2],";position:absolute;top:50%;width:",[0,120],"}\n.",[1],"coupon-title::before{left:",[0,-136],"}\n.",[1],"coupon-title::after{right:",[0,-136],";transform:rotate(180deg)}\n.",[1],"coupon-body{margin-top:",[0,29],"}\n.",[1],"coupon-body,.",[1],"coupon-item{align-items:center;display:flex;justify-content:space-between}\n.",[1],"coupon-item{background:#fff;border:1px solid #e1e1e1;border-radius:",[0,10],";box-shadow:0 2px 20px 0 hsla(0,0%,85%,.2);box-sizing:border-box;flex:1;height:",[0,254],";padding:",[0,30],"}\n.",[1],"coupon-item wx-p{margin:0}\n.",[1],"multi-cell{flex-direction:column;width:49%}\n.",[1],"multi-cell:last-child{margin-left:2%}\n.",[1],"single-cell{flex-direction:row;width:100%}\n.",[1],"coupon-text{align-items:center;display:flex;flex-direction:column}\n.",[1],"coupon-name{color:#fe8c00;font-size:",[0,36],";font-weight:600}\n.",[1],"coupon-description{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#646464;display:-webkit-box;font-size:",[0,24],";font-weight:400;max-width:",[0,240],";overflow:hidden;text-align:center;text-overflow:ellipsis}\n.",[1],"button-text{background:#f63;border:none;border-radius:",[0,10],";color:#fff;font-size:",[0,24],";font-weight:600;height:",[0,60],";line-height:",[0,60],";text-align:center;width:",[0,152],"}\nwx-button::after{border:none;content:\x22\x22;height:0;width:0}\n.",[1],"button-text.",[1],"disabled{background:#f6f6f6}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./gnc/components/promo-coupon/index.wxss:1:1380)",{path:"./gnc/components/promo-coupon/index.wxss"});
}