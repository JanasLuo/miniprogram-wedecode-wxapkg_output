var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['app.json'] = {"pages":["pages/index/index","pages/index/trade","pages/index/market","pages/index/account/main","pages/index/discover/main","pages/custom-tabbar/index","components/zhaoshang/index","components/zhaoshang/trade","components/hualin/index","components/hualin/trade","components/hualin/hold-stock","components/zhaoshang/asset","components/hualin/asset","components/zhaoshang/password","components/hualin/password","components/embeddedTrade"],"subPackages":[{"root":"pages/stockBasket/","pages":["square","squarePro","stock-basket-list","detail","updateHistory"]},{"root":"pages/asyncCom/","pages":["components/privpopup"]},{"root":"pages/portfolioSbg/","pages":["components/mpStockBasketList"]},{"root":"pages/noaccount/","pages":["index"]},{"root":"pages/detailSbg/","pages":["index","jgrate","event_detail","hydb","cpyBuyback","dzjy_detail","remindStock/index","remindStock/remindList","jgpjDetail","financeFileList","gudongList","FhspDetail","EtfBaseDetail","ownerListDetail","rzrqDetail","finance/cbzyDetail","gshgDetail"]},{"root":"pages/landscape/","pages":["landscape"]},{"root":"pages/quote/","pages":["quote","rotateDetail","tradeLineIntro","empty"]},{"root":"pages/market/","pages":["pages/index","pages/HotPlateBoard","pages/HotPlateList","pages/PlateList","pages/DxPage","pages/DxDetailPage","pages/DxIntroducePage","pages/DxPerformDetailPage","pages/ETFPage","pages/ETFRankPage","pages/TRankPage","pages/HsIndexEtf","pages/HotEtf","pages/CommonView","pages/NationalDebtDetail","pages/OverseasDetail","pages/RankPage","pages/RankList","pages/SpecialToolPage","pages/ConvertibleBondPage"]},{"root":"pages/account/","pages":["about","setting","privateSetting","aiSetting","recover/main","protocol","cancellation/apply","cancellation/query","cancellation/detail","cancellation/detailZhuxiao","cancellation/confirm","switch","applyrecords"]},{"root":"pages/profileCom/","pages":["brokerAccount","brokerUserName","history"]},{"root":"pages/common/","pages":["index"]},{"root":"pages/newsCon/","pages":["newsDetail/main","topic/main","video/mpPlayer","video/videoDetail"],"plugins":{"tencentvideo":{"version":"1.3.6","provider":"wxa75efa648b60994b"}}},{"root":"pages/video/","pages":["index"]},{"root":"pages/live/","pages":["liveDetail"]},{"root":"pages/searchAi/","pages":["main"]},{"root":"pages/marketHeadline/","pages":["List"],"name":"information_marketHeadline"},{"root":"pages/report/","pages":["morning/main","daily/main","AIFinancial/index","AIFinancial/list","AIFinancial/search"]},{"root":"pages/newsColumn/","pages":["ChooseNews"]},{"root":"pages/newsSbg/","pages":["index"]},{"root":"pages/commentSbg/","pages":["index"]},{"root":"pages/comment/","pages":["comment","detailView/main","personal/main","edit/edit"]},{"root":"pages/discover/","pages":["flash/main","wx-hot-news/main","wx-top-news/main","event/detail"]},{"root":"pages/square/","pages":["index"]},{"root":"pages/additional/","pages":["search/main","search/hot_stock/main","webview/index","topicPlaza/topicPlaza"]},{"root":"pages/stock/","pages":["report","shareholder","holder_us","detail_hr","detail_change","detail_buyback"]},{"root":"pages/guessRiseFall/","pages":["main","guest/main","news/main","commentDetails/main","agreement/main","goldEntry/main","exchange/main","rank/main","historyHome/main","strategy/main"]},{"root":"pages/apply/","pages":["video/main","videoNew/main","index","bindcard"]},{"root":"pages/mockTradeNew/","pages":["home/index","rank/index","deal/index","rule/index","hot/index","result/index"]},{"root":"pages/act/","pages":["navigateToMp/main","webview/main","holidayreward/main","hotspotreward/main","oldwithnew/main","transition/main","wx_subscribe","investcalendar/main","investcalendar/detail"]},{"root":"pages/broker/","pages":["transfer","system/error","preloadplugin"]},{"root":"pages/zhaoshang/","pages":["index"],"plugins":{"zhaoshang-trade":{"version":"0.1.77","provider":"wx821cd4a621f449e7","export":"exports/plugin.js","genericsImplementation":{"webview-index":{"main-webview":"/components/webView"}}}}},{"root":"pages/hualin/","pages":["index"],"plugins":{"hualin-trade":{"version":"0.1.71","provider":"wx8c0059a9f61679d1","export":"exports/plugin.js","genericsImplementation":{"webview-index":{"main-webview":"/components/webView"}}}}},{"root":"pages/common-second-page/","pages":["index"]},{"root":"pages/messagebox/","pages":["interaction/main","home/main","home/mainv2","plat/main","empty/main","custom/main","feedback/main","feedback/detail","brokerMessagePlugin"]}],"window":{"navigationBarTitleText":"腾讯微证券","enablePullDownRefresh":true,"navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black"},"tabBar":{"custom":false,"selectedColor":"#262E40","list":[{"pagePath":"pages/index/discover/main","iconPath":"static/nav/fx1.png","selectedIconPath":"static/nav/fx.png","text":"发现"},{"pagePath":"pages/index/index","iconPath":"static/nav/zx1.png","selectedIconPath":"static/nav/zx.png","text":"自选"},{"pagePath":"pages/index/market","iconPath":"static/nav/hq1.png","selectedIconPath":"static/nav/hq.png","text":"行情"},{"pagePath":"pages/index/trade","iconPath":"static/nav/zc1.png","selectedIconPath":"static/nav/zc.png","text":"交易"}]},"preloadRule":{"pages/index/index":{"network":"all","packages":["pages/quote","pages/market","pages/additional","pages/profileCom","pages/portfolioSbg","pages/noaccount","pages/discover"]},"pages/quote/quote":{"network":"all","packages":["pages/detailSbg","pages/newsCon","pages/newsSbg"]},"pages/index/account/main":{"network":"all","packages":["pages/messagebox","pages/square","pages/account","pages/guessRiseFall","pages/mockTradeNew"]},"pages/index/discover/main":{"network":"all","packages":["pages/newsCon"]},"pages/newsCon/newsDetail/main":{"network":"all","packages":[]},"pages/report/AIFinancial/index":{"network":"all","packages":["pages/newsCon"]},"pages/stockBasket/squarePro":{"network":"all","packages":["pages/newsCon"]}},"workers":"static/workers/","requiredBackgroundModes":["audio"],"lazyCodeLoading":"requiredComponents","usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"embeddedAppIdList":["wx821cd4a621f449e7","wxe1e9715c9b3f7904","wx5e94b5ebebe246b0","wx8c0059a9f61679d1","wx8182de72a1713fb5","wxd2e67692a2c81b80","wx8d36debd2261346f"]};
		__wxAppCode__['components/ChoosePrivacyModal.json'] = {"component":true,"usingComponents":{"layer-modal":"/components/LayerModal/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['components/LayerModal/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['components/Modal/Modal.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['components/PortfolioSyncModal.json'] = {"component":true,"usingComponents":{"layer-modal":"/components/LayerModal/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['components/PrivacyDialog/index.json'] = {"component":true,"usingComponents":{"modal":"/components/Modal/Modal","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['components/TabBar/TabBar.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['components/TabHost.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['components/TabView.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['components/accountBrokerAsset.json'] = {"component":true,"usingComponents":{"zhao-shang":"/components/zhaoshang/asset","hua-lin":"/components/hualin/asset","broker-asset-plugin-place-holder":"/components/brokerAssetPluginPlaceHolder","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['components/brokerAssetHoldStock.json'] = {"component":true,"usingComponents":{"empty":"/pages/index/portfolio/components/empty","hua-lin":"/components/hualin/hold-stock","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['components/brokerAssetPluginPlaceHolder.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['components/brokerPassword.json'] = {"component":true,"usingComponents":{"zhao-shang":"/components/zhaoshang/password","hua-lin":"/components/hualin/password","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['components/brokerPlugin.json'] = {"component":true,"usingComponents":{"system-error":"/pages/broker/system/error","zhao-shang":"/components/zhaoshang/index","hua-lin":"/components/hualin/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"system-error":"view"}};
		__wxAppCode__['components/embeddedTrade.json'] = {"componentPlaceholder":{"zhao-shang":"view","hua-lin":"view"},"usingComponents":{"mp-privacy-dialog":"/components/PrivacyDialog/index","zhao-shang":"plugin://wx821cd4a621f449e7/TradeStockEmbedded","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","hua-lin":"plugin://wx8c0059a9f61679d1/TradeStockEmbedded"}};
		__wxAppCode__['components/holdStockList.json'] = {"component":true,"usingComponents":{"stock-item-cell":"/pages/asyncCom/components/StockItemCell","caption":"/pages/index/portfolio/components/SortableCaption/mpCaption","caption-bar":"/pages/index/portfolio/components/CaptionBar/CaptionBar","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"stock-item-cell":"view"}};
		__wxAppCode__['components/hualin/asset.json'] = {"componentPlaceholder":{"plugin-asset":"asset-placeholder"},"usingComponents":{"mp-privacy-dialog":"/components/PrivacyDialog/index","asset-placeholder":"/components/brokerAssetPluginPlaceHolder","broker-asset-plugin-place-holder":"/components/brokerAssetPluginPlaceHolder","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","plugin-asset":"plugin://wx8c0059a9f61679d1/PluginAssetDataInfo"}};
		__wxAppCode__['components/hualin/hold-stock.json'] = {"componentPlaceholder":{"hold-stock":"view"},"usingComponents":{"mp-privacy-dialog":"/components/PrivacyDialog/index","hold-stock-list":"/components/holdStockList","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","hold-stock":"plugin://wx8c0059a9f61679d1/PluginAssetHoldStock"}};
		__wxAppCode__['components/hualin/index.json'] = {"componentPlaceholder":{"asset-index":"view","apply-recover":"view","apply-progress":"view"},"usingComponents":{"mp-privacy-dialog":"/components/PrivacyDialog/index","asset-index":"plugin://wx8c0059a9f61679d1/AssetIndex","apply-recover":"plugin://wx8c0059a9f61679d1/ApplyRecover","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","apply-progress":"plugin://wx8c0059a9f61679d1/ApplyProgress"}};
		__wxAppCode__['components/hualin/password.json'] = {"componentPlaceholder":{"plugin-password":"view"},"usingComponents":{"mp-privacy-dialog":"/components/PrivacyDialog/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","plugin-password":"plugin://wx8c0059a9f61679d1/PluginPassword"}};
		__wxAppCode__['components/hualin/trade.json'] = {"componentPlaceholder":{"trade-stock":"view"},"usingComponents":{"mp-privacy-dialog":"/components/PrivacyDialog/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","trade-stock":"plugin://wx8c0059a9f61679d1/TradeStock"}};
		__wxAppCode__['components/topbar/index.json'] = {"component":true,"usingComponents":{"guide-pull-down-access":"/pages/asyncCom/st-delivery-guide-pulldown-access/src/mp","qianji-red-point-placeholder":"/pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"guide-pull-down-access":"view","qianji-red-point-placeholder":"view"}};
		__wxAppCode__['components/webView.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['components/zhaoshang/asset.json'] = {"componentPlaceholder":{"plugin-asset":"asset-placeholder"},"usingComponents":{"mp-privacy-dialog":"/components/PrivacyDialog/index","asset-placeholder":"/components/brokerAssetPluginPlaceHolder","broker-asset-plugin-place-holder":"/components/brokerAssetPluginPlaceHolder","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","plugin-asset":"plugin://wx821cd4a621f449e7/PluginAssetDataInfo"}};
		__wxAppCode__['components/zhaoshang/index.json'] = {"componentPlaceholder":{"asset-index":"view","apply-recover":"view","apply-progress":"view"},"usingComponents":{"mp-privacy-dialog":"/components/PrivacyDialog/index","asset-index":"plugin://wx821cd4a621f449e7/AssetIndex","apply-recover":"plugin://wx821cd4a621f449e7/ApplyRecover","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","apply-progress":"plugin://wx821cd4a621f449e7/ApplyProgress"}};
		__wxAppCode__['components/zhaoshang/password.json'] = {"componentPlaceholder":{"plugin-password":"view"},"usingComponents":{"mp-privacy-dialog":"/components/PrivacyDialog/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","plugin-password":"plugin://wx821cd4a621f449e7/PluginPassword"}};
		__wxAppCode__['components/zhaoshang/trade.json'] = {"componentPlaceholder":{"trade-stock":"view"},"usingComponents":{"mp-privacy-dialog":"/components/PrivacyDialog/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","trade-stock":"plugin://wx821cd4a621f449e7/TradeStock"}};
		__wxAppCode__['node-modules/@tencent/st-status/h5/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['node-modules/@tencent/st-status/mp/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['node-modules/@tencent/stock-hq-core/components/Tab/Tab.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['node-modules/@tencent/stock-hq-core/components/Tab/Tabbar.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['node-modules/@tencent/wzq-privacy-policy-modal/PrivacyAndChoosePolicyModal.json'] = {"component":true,"usingComponents":{"layer-modal":"/node-modules/@tencent/wzq-privacy-policy-modal/components/layerModal","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyBar.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyModal.json'] = {"component":true,"usingComponents":{"layer-modal":"/node-modules/@tencent/wzq-privacy-policy-modal/components/layerModal","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['node-modules/@tencent/wzq-privacy-policy-modal/components/layerModal.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/custom-tabbar/index.json'] = {"enablePullDownRefresh":false,"disableScroll":true,"usingComponents":{"nav-bar":"/pages/asyncCom/components/navBar/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"nav-bar":"view"}};
		__wxAppCode__['pages/index/account/main.json'] = {"enablePullDownRefresh":true,"disableScroll":false,"backgroundColor":"#f5f6f9","navigationBarTitleText":"我的","componentPlaceholder":{"account":"view","account-com":"view"},"usingComponents":{"account-com":"/pages/profileCom/components/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/index/discover/main.json'] = {"enablePullDownRefresh":false,"disableScroll":true,"navigationStyle":"custom","componentPlaceholder":{"discover":"view"},"usingComponents":{"discover":"/pages/discover/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/index/index-portfolio-yy-activity-choose-recommend.json'] = {"component":true,"usingComponents":{"index-portfolio-yy-activity-choose-recommend":"/pages/index/index-portfolio-yy-activity-choose-recommend","portfolio-sync-modal":"/components/PortfolioSyncModal","privacy-and-choose-policy-modal":"/node-modules/@tencent/wzq-privacy-policy-modal/PrivacyAndChoosePolicyModal","task":"/pages/asyncCom/st-act-task/components/task/index","top-bar":"/components/topbar/index","preload-plugin":"/pages/broker/preloadplugin","broker-password":"/components/brokerPassword","portfolio":"/pages/index/portfolio/mpPortfolio","broker-asset-hold-stock":"/components/brokerAssetHoldStock","marquee-wzqxcx":"/pages/asyncCom/stock-base-marquee/Index","global-curtain-adv":"/pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp","new-stock-curtain":"/pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index","bubble-wzqxcx":"/pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index","welcome":"/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index","follow-guide":"/pages/asyncCom/components/followGuide","marquee-dialog-adv":"/pages/asyncCom/stock-base-marquee/components/dialogAdv","privacy-policy-bar":"/node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyBar","bottom-banner":"/pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index","choose-recommend":"/pages/asyncCom/st-choose-recommend/components/recommend/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"task":"view","preload-plugin":"view","marquee-wzqxcx":"view","global-curtain-adv":"view","new-stock-curtain":"view","bubble-wzqxcx":"view","welcome":"view","follow-guide":"view","marquee-dialog-adv":"view","bottom-banner":"view","choose-recommend":"view"}};
		__wxAppCode__['pages/index/index.json'] = {"enablePullDownRefresh":false,"disableScroll":true,"onReachBottomDistance":300,"navigationStyle":"custom","componentPlaceholder":{"task":"view","preload-plugin":"view","personal-protect":"view","redbag-activity":"view","marquee-wzqxcx":"view","global-curtain-adv":"view","new-stock-curtain":"view","bubble-wzqxcx":"view","welcome":"view","follow-guide":"view","marquee-dialog-adv":"view","bottom-banner":"view","choose-recommend":"view"},"pageOrientation":"auto","usingComponents":{"index-portfolio-yy-activity-choose-recommend":"/pages/index/index-portfolio-yy-activity-choose-recommend","portfolio-sync-modal":"/components/PortfolioSyncModal","privacy-and-choose-policy-modal":"/node-modules/@tencent/wzq-privacy-policy-modal/PrivacyAndChoosePolicyModal","task":"/pages/asyncCom/st-act-task/components/task/index","top-bar":"/components/topbar/index","preload-plugin":"/pages/broker/preloadplugin","broker-password":"/components/brokerPassword","portfolio":"/pages/index/portfolio/mpPortfolio","broker-asset-hold-stock":"/components/brokerAssetHoldStock","marquee-wzqxcx":"/pages/asyncCom/stock-base-marquee/Index","global-curtain-adv":"/pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp","new-stock-curtain":"/pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index","bubble-wzqxcx":"/pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index","welcome":"/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index","follow-guide":"/pages/asyncCom/components/followGuide","marquee-dialog-adv":"/pages/asyncCom/stock-base-marquee/components/dialogAdv","privacy-policy-bar":"/node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyBar","bottom-banner":"/pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index","choose-recommend":"/pages/asyncCom/st-choose-recommend/components/recommend/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/index/market.json'] = {"enablePullDownRefresh":false,"disableScroll":true,"navigationStyle":"custom","componentPlaceholder":{"market":"view","basket-guide-modal":"view"},"usingComponents":{"market":"/pages/market/pages/index","top-bar":"/components/topbar/index","privacy-policy-modal":"/node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyModal","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/index/portfolio/components/CaptionBar/CaptionBar.json'] = {"component":true,"usingComponents":{"caption-item":"/pages/index/portfolio/components/CaptionBar/CaptionItem","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/index/portfolio/components/CaptionBar/CaptionItem.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/index/portfolio/components/SortableCaption/mpCaption.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/index/portfolio/components/choose/addStock.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/index/portfolio/components/empty.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/index/portfolio/components/mpTabbar.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/index/portfolio/mpPortfolio.json'] = {"componentGenerics":{"scoped-slots-yy-activity-choose-recommend":true},"component":true,"usingComponents":{"mp-tabbar":"/pages/index/portfolio/components/mpTabbar","stock-list":"/pages/index/portfolio/mpPortfolioList","group-pop":"/pages/portfolioSbg/components/batch/MPGroupPop","stock-basket-list":"/pages/portfolioSbg/components/mpStockBasketList","choose-recommend":"/pages/asyncCom/st-choose-recommend/components/recommend/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"group-pop":"view","stock-basket-list":"view","choose-recommend":"view"}};
		__wxAppCode__['pages/index/portfolio/mpPortfolioList.json'] = {"componentGenerics":{"scoped-slots-yy-activity-choose-recommend":true},"component":true,"usingComponents":{"caption-bar":"/pages/index/portfolio/components/CaptionBar/CaptionBar","caption":"/pages/index/portfolio/components/SortableCaption/mpCaption","stock-item-chart":"/pages/portfolioSbg/components/StockItemChart","empty":"/pages/index/portfolio/components/empty","add-stock":"/pages/index/portfolio/components/choose/addStock","redbag-activity":"/pages/asyncCom/st-wave-redbag/components/redbag-activity/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"stock-item-chart":"view","redbag-activity":"view"}};
		__wxAppCode__['pages/index/trade.json'] = {"enablePullDownRefresh":false,"disableScroll":true,"navigationStyle":"custom","navigationBarTitleText":"","componentPlaceholder":{"task":"view","asset":"view"},"backgroundColor":"#f5f6fa","usingComponents":{"asset":"/pages/noaccount/OpenAccount/OpenTransferPage","top-bar":"/components/topbar/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['project.config.json'] = {"miniprogramRoot":"","__compileDebugInfo__":{"from":"ci","useNewCompileModule":true,"devtoolsVersion":"0","compileSetting":{"es6":true,"es7":true,"minify":true},"ciVersion":"1.9.26"}};
		__wxAppCode__['sitemap.json'] = {"desc":"关于本文件的更多信息，请参考文档 https://developers.weixin.qq.com/miniprogram/dev/framework/sitemap.html","rules":[{"action":"allow","page":"*"}]};
		__wxAppCode__['wxcomponents/wxml-to-canvas/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __pageFrameStartTime__=Date.now();var __webviewId__;var __wxAppCode__=__wxAppCode__||{};var __mainPageFrameReady__=__globalThis.__mainPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx || [];
__WXML_GLOBAL__.ops_set.$gwx=z;
__WXML_GLOBAL__.ops_init.$gwx=true;
var nv_require=function(){var nnm={"p_./pages/index/portfolio/swiper-events.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/index/portfolio/mpPortfolio.wxml']={};
f_['./pages/index/portfolio/mpPortfolio.wxml']['events'] =f_['./pages/index/portfolio/swiper-events.wxs'] || nv_require("p_./pages/index/portfolio/swiper-events.wxs");
f_['./pages/index/portfolio/mpPortfolio.wxml']['events']();

f_['./pages/index/portfolio/swiper-events.wxs'] = nv_require("p_./pages/index/portfolio/swiper-events.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_lastTouchX = 0;var nv_shouldMove = true;var nv_moveStartX = 0;nv_module.nv_exports = ({nv_touchstart:(function (nv_event){if (nv_event.nv_currentTarget.nv_dataset.nv_first || nv_event.nv_currentTarget.nv_dataset.nv_last){nv_moveStartX = nv_event.nv_touches[(0)].nv_pageX;nv_lastTouchX = nv_moveStartX}}),nv_touchmove:(function (nv_event){if (nv_event.nv_currentTarget.nv_dataset.nv_first || nv_event.nv_currentTarget.nv_dataset.nv_last){var nv_changeDelta = nv_event.nv_touches[(0)].nv_pageX - nv_lastTouchX;var nv_startDelta = nv_moveStartX - nv_event.nv_touches[(0)].nv_pageX;if (nv_event.nv_currentTarget.nv_dataset.nv_first){if (nv_shouldMove){if (nv_startDelta > 0){nv_shouldMove = true} else {nv_shouldMove = nv_changeDelta < 0}}};if (nv_event.nv_currentTarget.nv_dataset.nv_last){if (nv_shouldMove){if (nv_startDelta < 0){nv_shouldMove = true} else {nv_shouldMove = nv_changeDelta > 0}}};nv_lastTouchX = nv_event.nv_touches[(0)].nv_pageX;return(nv_shouldMove)}}),nv_touchend:(function (nv_event){if (nv_event.nv_currentTarget.nv_dataset.nv_first || nv_event.nv_currentTarget.nv_dataset.nv_last){nv_lastTouchX = 0;nv_shouldMove = true}}),});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/index/index.wxss'))__COMMON_STYLESHEETS__['./pages/index/index.wxss']=[".",[1],"index-wrapper{background:var(--fill-1);background-position:bottom 6.4vmin center;background-repeat:no-repeat;background-size:24.267vmin 4.8vmin;height:100%}\n.",[1],"index-wrapper.",[1],"showPrivacyPolicyBar{background-position:bottom 14.933vmin center}\n.",[1],"index-wrapper.",[1],"show-logo{background-image:url(https://st.gtimg.com/design/114b3ab0b5052774e13de00c771146a1.png)}\n.",[1],"search-header{background-color:#fff;box-sizing:border-box;display:flex;flex-direction:column;height:12vmin;justify-content:center;padding:0 2.667vmin;position:sticky;position:-webkit-sticky;top:0;z-index:14}\n.",[1],"skin-black .",[1],"search-header{background-color:#12161f}\n.",[1],"search-header .",[1],"box-search{height:6.933vmin;padding:0}\n.",[1],"search-header .",[1],"row-sear{background-color:#f8f9fa;border:none;border-radius:1.067vmin;position:relative;width:100%}\n.",[1],"skin-black .",[1],"search-header .",[1],"row-sear{background-color:#000}\n.",[1],"search-header .",[1],"row-sear wx-input{color:#9599a1;font-size:3.467vmin;height:6.933vmin;line-height:1;margin-left:8.667vmin;padding-bottom:.267vmin;text-align:justify}\n.",[1],"skin-black .",[1],"search-header .",[1],"row-sear wx-input{color:#676d79}\n.",[1],"search-header .",[1],"row-sear{height:6.933vmin}\n.",[1],"search-header .",[1],"row-sear wx-input::input-placeholder{color:#676d79}\n.",[1],"search-header .",[1],"placeholder-center{vertical-align:initial}\n.",[1],"search-header .",[1],"search-icon{left:3.467vmin;position:absolute;top:1.6vmin}\n",];
var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead([])();setCssToHead([".",[1],"yy-guide{position:fixed;top:50%;width:100%;z-index:999}\n.",[1],"yy-guide,.",[1],"yy-guide .",[1],"guide{display:flex;flex-direction:row;justify-content:center}\n.",[1],"yy-guide .",[1],"guide{align-items:center;background:rgba(78,85,102,.8);border-radius:1.067vmin;color:#fff;font-family:Source Han Sans CN;font-size:4.267vmin;height:10.667vmin;padding:0 4.267vmin}\n.",[1],"yy-guide .",[1],"guide .",[1],"guide-icon{margin-right:1.067vmin}\n.",[1],"yy-guide .",[1],"guide .",[1],"guide-icon,.",[1],"yy-icon-default,.",[1],"yy-icon-default wx-img{height:5.333vmin;width:5.333vmin}\n.",[1],"yy-icon-small,.",[1],"yy-icon-small wx-img{height:2.8vmin!important;width:2.8vmin!important}\n.",[1],"yy-icon-medium,.",[1],"yy-icon-medium wx-img{height:11.733vmin!important;width:11.733vmin!important}\n.",[1],"yy-icon-large{height:16vmin!important;width:16vmin!important}\n.",[1],"yy-icon-large wx-img{height:11.733vmin!important;width:11.733vmin!important}\n.",[1],"yy-button{align-items:center;background:#3077ec;border:0;color:#fff;display:flex;height:7.467vmin;justify-content:center;width:17.333vmin}\n.",[1],"yy-button-small{border-radius:3.733vmin;height:8vmin;width:18.667vmin}\n.",[1],"yy-button-medium{border-radius:5.867vmin;height:11.733vmin;width:61.333vmin}\n.",[1],"yy-button-large{border-radius:6.667vmin;height:11.733vmin;width:92vmin}\n.",[1],"yy-snackbar-wrapper{align-items:center;display:flex;justify-content:center;width:100%}\n.",[1],"yy-snackbar-wrapper .",[1],"yy-snackbar{background:rgba(78,85,102,.8);border-radius:1.067vmin;color:#fff;font-size:4vmin;height:10.667vmin;justify-content:space-between;line-height:1.2;padding:0 2.267vmin 0 2.667vmin;width:100%;width:69.333vmin}\n.",[1],"yy-snackbar-wrapper .",[1],"yy-snackbar,.",[1],"yy-snackbar-wrapper .",[1],"yy-snackbar-left{align-items:center;display:flex;flex-direction:row}\n.",[1],"yy-snackbar-wrapper .",[1],"yy-snackbar-left .",[1],"yy-snackbar-logo{margin-right:1.067vmin}\n.",[1],"yy-snackbar-wrapper .",[1],"yy-snackbar-right{align-items:center;display:flex}\n.",[1],"yy-snackbar-wrapper .",[1],"yy-snackbar-right .",[1],"yy-snackbar-btn{margin-right:2.133vmin;padding:0}\n.",[1],"yy-snackbar-wrapper .",[1],"yy-snackbar-right .",[1],"yy-snackbar-close{align-items:center;display:flex;height:5.333vmin;justify-content:center;width:5.333vmin}\n.",[1],"yy-snackbar-wrapper .",[1],"yy-snackbar-right .",[1],"yy-snackbar-close .",[1],"snackbar-close-img{height:2.667vmin;width:2.667vmin}\n.",[1],"yy-count-down{align-items:center;display:flex;flex-direction:column;justify-content:center}\n.",[1],"yy-count-down .",[1],"logo,.",[1],"yy-count-down .",[1],"logo .",[1],"logo-img{height:5.867vmin;width:13.867vmin}\n.",[1],"yy-count-down .",[1],"logo .",[1],"logo-img{display:block}\n.",[1],"yy-count-down .",[1],"count{background:#262e40;border-radius:1.067vmin;height:2.133vmin;position:relative;width:16vmin;z-index:2}\n.",[1],"yy-count-down .",[1],"count .",[1],"fill{animation-name:yy-count-down-fill;animation-timing-function:linear;background:#3077ec;border-radius:1.067vmin;height:2.133vmin}\n.",[1],"yy-count-down .",[1],"text{align-items:center;background:rgba(78,85,102,.8);border-bottom-left-radius:1.067vmin;border-bottom-right-radius:1.067vmin;color:#fff;display:flex;flex-direction:column;font-size:2.4vmin;height:8vmin;justify-content:center;text-align:center;width:14.933vmin}\n@keyframes yy-count-down-fill{0%{width:0}\n100%{width:100%}\n}.",[1],"yy-bubble{align-items:center;animation:yy-bubble-show .2s linear;background-color:rgba(78,85,102,.8);border-radius:.533vmin;box-sizing:border-box;color:#fff;display:flex;font-size:4vmin;line-height:5.067vmin;max-width:49.333vmin;padding:1.067vmin .8vmin 1.067vmin 1.333vmin;position:absolute;z-index:98}\n.",[1],"yy-bubble .",[1],"text{-webkit-box-orient:vertical;-webkit-line-clamp:2;display:-webkit-box;overflow:hidden;text-overflow:ellipsis}\n.",[1],"yy-bubble.",[1],"fixed{position:fixed!important;right:12vmin;top:4vmin}\n.",[1],"yy-bubble.",[1],"noclose{padding:2.133vmin 2.667vmin}\n.",[1],"yy-bubble .",[1],"arrow{fill:rgba(78,85,102,.8);height:1.867vmin;position:absolute;right:4vmin;top:-1.867vmin;transform:rotate(180deg);width:4.267vmin}\n.",[1],"yy-bubble .",[1],"logo{margin-right:.8vmin}\n@keyframes yy-bubble-show{0%{opacity:0}\n99%{opacity:0}\n100%{opacity:1}\n}.",[1],"yy-bubble .",[1],"close-box{align-items:center;display:flex;justify-content:center;margin-bottom:.667vmin;margin-left:.667vmin;text-align:center;width:7.2vmin}\n.",[1],"yy-bubble .",[1],"close-box .",[1],"close-img{color:#fff;font-size:2.8vmin}\nwx-dd,wx-dl,wx-dt,wx-form,wx-h1,wx-h2,wx-input,wx-li,wx-ol,wx-p,body,wx-select,wx-ul{height:100%;margin:0;padding:0}\nbody{-webkit-text-size-adjust:none!important;-webkit-tap-highlight-color:rgba(0,0,0,0);font-family:stockFont,-apple-system,BlinkMacSystemFont,Roboto,PingFang SC,Hiragino Sans GB,Source Han Sans CN,sans-serif;-webkit-user-select:none}\n@font-face{font-family:stockFont;font-style:normal;font-weight:100 900;src:url(https://st.gtimg.com/files/20230602_l7dx803o3vk.ttf) format(\x22truetype\x22)}\n.",[1],"hide{display:none!important}\n.",[1],"hidden{visibility:hidden!important}\n.",[1],"block{display:block}\n.",[1],"show{display:block!important}\n.",[1],"blue{color:#4280f2!important}\n.",[1],"red,.",[1],"rise{color:#e63535!important}\n.",[1],"drop,.",[1],"green{color:#1caa3c!important}\n.",[1],"orange{color:#ffa337!important}\n.",[1],"black{color:#353535!important}\n.",[1],"gray,.",[1],"gray-none{color:#262e40!important}\n.",[1],"grayblue{color:#576b95!important}\n.",[1],"lightgray{color:#f7f7f7}\n.",[1],"white{color:#fff!important}\n.",[1],"trans-white{color:hsla(0,0%,100%,.5)!important}\n.",[1],"bg-gray{background-color:#efeff4}\n.",[1],"font-m{font-size:3.733vmin!important}\n.",[1],"align-l{text-align:left!important}\n.",[1],"align-r{text-align:right!important}\n.",[1],"align-c{text-align:center!important}\n.",[1],"container,.",[1],"context{font-size:2.133vmin;height:100%}\n.",[1],"footer{color:#b2b2b2;font-size:2.4vmin;height:2.4vmin;line-height:2.4vmin;padding:4.533vmin 0 4vmin;position:relative;text-align:center}\n.",[1],"ft-10{font-size:2.667vmin!important}\n.",[1],"ft-11{font-size:2.933vmin!important}\n.",[1],"ft-12{font-size:3.2vmin!important}\n.",[1],"ft-13{font-size:3.467vmin!important}\n.",[1],"ft-14{font-size:3.733vmin!important}\n.",[1],"ft-15{font-size:4vmin!important}\n.",[1],"ft-16{font-size:4.267vmin!important}\n.",[1],"ft-18{font-size:4.8vmin!important}\n.",[1],"ft-20{font-size:40rp!important}\n.",[1],"ft-bold{font-weight:600}\n.",[1],"auto-adapt{font-size:1.333vmin}\n.",[1],"container{min-height:100%}\nwx-body{font-size:3.733vmin;min-height:55.467vmin}\nbody{height:100%}\n.",[1],"flex{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex}\n.",[1],"flex-direction-column{-webkit-box-orient:vertical;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column}\n.",[1],"flex-1{-webkit-box-flex:1;-webkit-flex:1;-ms-flex:1;flex:1}\n.",[1],"flex-pack-justify{-webkit-box-pack:justify;-ms-flex-pack:justify;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"flex-align-center{-webkit-box-align:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center}\n.",[1],"flex-pack-center{-webkit-box-pack:center;-ms-flex-pack:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"row-center{color:#888;line-height:7.467vmin;width:100%}\n.",[1],"row-ipt{width:85%}\n.",[1],"input-txt{color:#667ba1}\n.",[1],"css-search{height:4vmin;position:relative;width:4vmin}\n.",[1],"css-rise{height:1.6vmin;position:relative;width:1.6vmin}\n.",[1],"css-drop{transform:rotate(180deg);-webkit-transform:rotate(180deg)}\n.",[1],"box-close{background-color:#ccc;border-radius:50%;height:4.267vmin;position:relative;width:4.267vmin}\n.",[1],"close-x:after,.",[1],"close-x:before{background-color:#000;content:\x22\x22;display:inline-block;height:.267vmin;left:50%;margin-left:-.667vmin;position:absolute;top:.933vmin;width:1.333vmin}\n.",[1],"close-x:before{transform:rotate(45deg);-webkit-transform:rotate(45deg)}\n.",[1],"close-x:after{transform:rotate(-45deg);-webkit-transform:rotate(-45deg)}\n.",[1],"no-cont{display:none;padding-top:21.333vmin;text-align:center}\n.",[1],"show-no-cont .",[1],"no-cont{display:block;left:50%;padding-top:21.333vmin;position:relative;transform:translate(-50%);-webkit-transform:translate(-50%)}\n.",[1],"pic-none{display:inline-block}\n.",[1],"show-no-cont .",[1],"no-cont{color:#6c7eb3;font-size:3.2vmin;margin-bottom:1.867vmin}\n.",[1],"btn-blue-bar{background-color:#007aff;color:#fff;display:block;font-size:4.8vmin;height:13.333vmin;line-height:13.333vmin;text-align:center;width:100%}\n.",[1],"flex-2{-webkit-box-flex:2;-webkit-flex:2;-ms-flex:2;flex:2}\n.",[1],"row-btn{padding:0 4vmin}\n@font-face{font-family:icomoon;font-style:normal;font-weight:400;src:url(https://st.gtimg.com/files/062bd50d_nR-H9XuqMcf.woff2) format(\x22woff2\x22),url(https://st.gtimg.com/files/062bd50d_1Ac4mcZiMcA.woff) format(\x22woff\x22)}\n[class*\x3d\x22 icon-\x22],[class^\x3d\x22icon-\x22]{speak:none;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:icomoon;font-size:3.2vmin;font-style:normal;font-variant:normal;font-weight:400;line-height:1;text-transform:none}\n.",[1],"icon-search:before{content:\x22\\e907\x22}\n.",[1],"icon-prism:before{content:\x22\\e909\x22}\n.",[1],"icon-victory:before{content:\x22\\e90a\x22}\n.",[1],"icon-goback:before{content:\x22\\e90b\x22}\n.",[1],"icon-signalup:before{content:\x22\\e90c\x22}\n.",[1],"icon-clock:before{content:\x22\\e90d\x22}\n.",[1],"icon-umbrella:before{content:\x22\\e90e\x22}\n.",[1],"icon-more:before{content:\x22\\e90f\x22}\n.",[1],"icon-logo2:before{content:\x22\\e910\x22}\n.",[1],"icon-alert:before{content:\x22\\e911\x22}\n.",[1],"icon-debt:before{content:\x22\\e912\x22}\n.",[1],"icon-arrow:before{content:\x22\\e913\x22}\n.",[1],"icon-bankcard:before{content:\x22\\e914\x22}\n.",[1],"icon-idcard:before{content:\x22\\e915\x22}\n.",[1],"icon-download:before{content:\x22\\e916\x22}\n.",[1],"icon-rank:before{content:\x22\\e917\x22}\n.",[1],"icon-set:before{content:\x22\\e918\x22}\n.",[1],"icon-broker-hl:before{content:\x22\\e919\x22}\n.",[1],"icon-broker-zs:before{content:\x22\\e91a\x22}\n.",[1],"icon-rmb:before{content:\x22\\e91b\x22}\n.",[1],"icon-plate:before{content:\x22\\e91c\x22}\n.",[1],"icon-cci:before{content:\x22\\e91d\x22}\n.",[1],"icon-opencur:before{content:\x22\\e91e\x22}\n.",[1],"icon-cib:before{content:\x22\\e924\x22}\n.",[1],"icon-citic:before{content:\x22\\e925\x22}\n.",[1],"icon-cmbc:before{content:\x22\\e926\x22}\n.",[1],"icon-nbcb:before{content:\x22\\e927\x22}\n.",[1],"icon-njcb:before{content:\x22\\e928\x22}\n.",[1],"icon-psbc:before{content:\x22\\e929\x22}\n.",[1],"icon-spdb:before{content:\x22\\e92a\x22}\n.",[1],"icon-logo:before{content:\x22\\e92b\x22}\n.",[1],"icon-gotop:before{content:\x22\\e92c\x22}\n.",[1],"icon-camera:before{content:\x22\\e92d\x22}\n.",[1],"icon-webank:before{content:\x22\\e92e\x22}\n.",[1],"icon-gxb:before{content:\x22\\e92f\x22}\n.",[1],"icon-del:before{content:\x22\\e930\x22}\n.",[1],"icon-add2:before{content:\x22\\e931\x22}\n.",[1],"icon-reduce2:before{content:\x22\\e932\x22}\n.",[1],"icon-sh:before{content:\x22\\e933\x22}\n.",[1],"icon-ccb:before{content:\x22\\e934\x22}\n.",[1],"icon-ceb:before{content:\x22\\e935\x22}\n.",[1],"icon-gdb:before{content:\x22\\e936\x22}\n.",[1],"icon-cmb:before{content:\x22\\e937\x22}\n.",[1],"icon-comm:before{content:\x22\\e938\x22}\n.",[1],"icon-hxb:before{content:\x22\\e939\x22}\n.",[1],"icon-icbc:before{content:\x22\\e93a\x22}\n.",[1],"icon-tick:before{content:\x22\\e93b\x22}\n.",[1],"icon-sz:before{content:\x22\\e93c\x22}\n.",[1],"icon-info:before{content:\x22\\e93d\x22}\n.",[1],"icon-nreduce:before{content:\x22\\e93e\x22}\n.",[1],"icon-reduce:before{content:\x22\\e93f\x22}\n.",[1],"icon-abc:before{content:\x22\\e940\x22}\n.",[1],"icon-add:before{content:\x22\\e941\x22}\n.",[1],"icon-refresh:before{content:\x22\\e942\x22}\n.",[1],"icon-user2:before{content:\x22\\e943\x22}\n.",[1],"icon-close:before{content:\x22\\e944\x22}\n.",[1],"icon-backspace:before{content:\x22\\e945\x22}\n.",[1],"icon-boc:before{content:\x22\\e946\x22}\n.",[1],"icon-wait:before{content:\x22\\e947\x22}\n.",[1],"icon-close2:before{content:\x22\\e948\x22}\n.",[1],"icon-IPO:before{content:\x22\\e949\x22}\n.",[1],"icon-bind:before{content:\x22\\e94a\x22}\n.",[1],"icon-card:before{content:\x22\\e94b\x22}\n.",[1],"icon-open:before{content:\x22\\e94c\x22}\n.",[1],"icon-purse:before{content:\x22\\e94d\x22}\n.",[1],"icon-ordering:before{content:\x22\\e94e\x22}\n.",[1],"icon-pab:before{content:\x22\\e94f\x22}\n.",[1],"icon-heart:before{content:\x22\\e950\x22}\n.",[1],"icon-norecord:before{content:\x22\\e951\x22}\n.",[1],"icon-scard:before{content:\x22\\e952\x22}\n.",[1],"icon-succ:before{content:\x22\\e953\x22}\n.",[1],"icon-edit:before{content:\x22\\e954\x22}\n.",[1],"icon-inf:before{content:\x22\\e955\x22}\n.",[1],"icon-mark:before{content:\x22\\e956\x22}\n.",[1],"icon-tick2:before{content:\x22\\e957\x22}\n.",[1],"icon-usercur:before{content:\x22\\e958\x22}\n.",[1],"icon-couple:before{content:\x22\\e959\x22}\n.",[1],"icon-user:before{content:\x22\\e95a\x22}\n.",[1],"icon-ipo:before{content:\x22\\e95b\x22}\n.",[1],"icon-bill:before{content:\x22\\e95c\x22}\n.",[1],"icon-withdraw:before{content:\x22\\e95d\x22}\n.",[1],"icon-broker-hb:before{content:\x22\\e95e\x22}\n.",[1],"icon-recharge:before{content:\x22\\e95f\x22}\n.",[1],"icon-detailcur:before{content:\x22\\e960\x22}\n.",[1],"icon-detail:before{content:\x22\\e961\x22}\n.",[1],"icon-infmtcur:before{content:\x22\\e962\x22}\n.",[1],"icon-infmt:before{content:\x22\\e963\x22}\n.",[1],"icon-selfcur:before{content:\x22\\e964\x22}\n.",[1],"icon-rise:before{content:\x22\\e965\x22}\n.",[1],"icon-drop:before{content:\x22\\e966\x22}\n.",[1],"icon-self:before{content:\x22\\e967\x22}\n.",[1],"icon-ai:before{content:\x22\\e968\x22}\n.",[1],"icon-pen:before{content:\x22\\e969\x22}\n.",[1],"on-check{visibility:visible}\n@font-face{font-family:label;font-style:normal;font-weight:400;src:url(https://st.gtimg.com/files/062bd50d_1a7kW88-yOG.woff2) format(\x22woff2\x22),url(https://st.gtimg.com/files/062bd50d_FqXZuDqWhHU.woff) format(\x22woff\x22)}\n[class*\x3d\x22 lbl-\x22],[class^\x3d\x22lbl-\x22]{speak:none;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:label;font-size:2.667vmin;font-style:normal;font-variant:normal;font-weight:400;line-height:1;text-transform:none}\n.",[1],"lbl-us-market:before{content:\x22\\e903\x22}\n.",[1],"lbl-hk-market:before{content:\x22\\e900\x22}\n.",[1],"lbl-sh-market:before{content:\x22\\e901\x22}\n.",[1],"lbl-sz-market:before{content:\x22\\e902\x22}\n.",[1],"lbl-pt-market:before{content:\x22板\x22}\n.",[1],"lbl-bj-market:before{content:\x22BJ\x22}\n.",[1],"lbl-nq-market:before{content:\x22NQ\x22}\n.",[1],"lbl-cs-market:before,.",[1],"lbl-ft-market:before{content:\x22指\x22}\n.",[1],"lbl-fu-market:before{content:\x22FT\x22}\n.",[1],"lbl-bj-market,.",[1],"lbl-cs-market,.",[1],"lbl-ft-market,.",[1],"lbl-fu-market,.",[1],"lbl-hk-market,.",[1],"lbl-kc-market,.",[1],"lbl-nq-market,.",[1],"lbl-pt-market,.",[1],"lbl-sh-market,.",[1],"lbl-sz-market,.",[1],"lbl-us-market{display:inline-block;margin-right:1.067vmin}\n.",[1],"lbl-kc-market{background-image:url(https://st.gtimg.com/design/35a415a9038999ba4a61b90d18fe2ddf.png);background-size:100% 100%;border-radius:.267vmin;height:2.667vmin;width:4vmin}\n.",[1],"lbl-sh-market,.",[1],"lbl-sz-market{color:#eb5a66}\n.",[1],"lbl-hk-market{color:#eb9664}\n.",[1],"lbl-cs-market,.",[1],"lbl-ft-market,.",[1],"lbl-fu-market{background-color:#70bfed;color:#fff;padding:0 .533vmin .267vmin}\n.",[1],"lbl-bj-market,.",[1],"lbl-pt-market{background-color:#eb5a66;color:#fff;padding:0 .533vmin .267vmin}\n.",[1],"lbl-nq-market{background-color:#e0b863;color:#fff;padding:0 .533vmin .267vmin}\n.",[1],"lbl-us-market{color:#5692f2}\n@media only screen and (device-width:375px) and (device-height:812px) and (-webkit-device-pixel-ratio:3){.",[1],"adaptive-btn-wrap,.",[1],"details-btn,.",[1],"fixed-btn{background:#fbfafc;padding-bottom:",[0,40],"}\n.",[1],"btn-gray-tips{background:#fbfafc}\n}@media only screen and (device-width:414px) and (device-height:896px) and (-webkit-device-pixel-ratio:3){.",[1],"adaptive-btn-wrap,.",[1],"details-btn,.",[1],"fixed-btn{background:#fbfafc;padding-bottom:",[0,40],"}\n.",[1],"btn-gray-tips{background:#fbfafc}\n}.",[1],"item-top-hd,.",[1],"switch-nav-line .",[1],"cur-tab,.",[1],"wrap-nav .",[1],"lay-nav .",[1],"nav-cur{font-weight:500!important}\n@media (width:360){.",[1],"item-top-hd,.",[1],"switch-nav-line .",[1],"cur-tab,.",[1],"wrap-nav .",[1],"lay-nav .",[1],"nav-cur{font-weight:700}\n}.",[1],"font_26{font-size:3.467vmin!important}\n.",[1],"ellipsis-text{-webkit-box-orient:vertical;-webkit-line-clamp:1;display:-webkit-box;overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.",[1],"search-icon{background-size:100% 100%;background:url(https://st.gtimg.com/design/101fcf2b5be3050e6b56e3b846944de9.svg);height:3.867vmin;width:3.733vmin}\n@-webkit-keyframes load{0%,100%,80%{opacity:.1}\n40%{opacity:1}\n}@keyframes load{0%,100%,80%{opacity:.1}\n40%{opacity:1}\n}.",[1],"wx-sup{margin-top:-.4vmin;transform:scale(.7)}\n.",[1],"plugin-account-bind wx-checkbox .",[1],"wx-checkbox-input{border-radius:50%}\n.",[1],"plugin-account-bind wx-checkbox .",[1],"wx-checkbox-input.",[1],"wx-checkbox-input-checked{background-color:var(--color-primary-1);border-color:var(--color-primary-1)}\n.",[1],"plugin-account-bind wx-checkbox .",[1],"wx-checkbox-input.",[1],"wx-checkbox-input-checked::before{border-radius:50%;color:#fff}\n.",[1],"plugin-trade-history .",[1],"st-segment-item,.",[1],"plugin-transfer-fund .",[1],"st-segment-item{border-color:var(--color-primary-1);color:var(--color-primary-1)}\n.",[1],"plugin-trade-history .",[1],"st-segment-item-selected,.",[1],"plugin-transfer-fund .",[1],"st-segment-item-selected{background:var(--color-primary-1);color:#fff}\n.",[1],"plugin-debt .",[1],"st-segment{height:11.733vmin}\n.",[1],"plugin-debt .",[1],"st-segment-item{border:none;color:var(--text-color-2);font-size:4vmin;line-height:5.6vmin}\n.",[1],"plugin-debt .",[1],"st-segment-item-selected{background:none;color:var(--text-color-1);font-weight:500}\n.",[1],"plugin-debt .",[1],"st-segment-item-selected::after{background:var(--color-primary-1);border-radius:.4vmin;bottom:1.867vmin;content:\x22 \x22;height:.8vmin;left:50%;position:absolute;transform:translateX(-50%);width:3.2vmin}\n.",[1],"plugin-transfer-fund .",[1],"st-segment{margin:0 auto;width:54vmin}\n.",[1],"broker-index .",[1],"apply-container-root{height:auto!important}\n.",[1],"plugin-product-duotianqi-project-detail .",[1],"st-divider-with-text{height:0!important}\n.",[1],"st-status .",[1],"st-status__loading .",[1],"st-status__dot{height:",[0,14],"!important;margin-right:",[0,12],"!important;width:",[0,14],"!important}\n.",[1],"st-status .",[1],"st-status__loading .",[1],"st-status__dot.",[1],"st-status__dot-3{margin-right:0!important}\n.",[1],"common-trace-light::before{animation:searchLights .5s cubic-bezier(.1,0,.5,.5) 0s infinite;background-image:linear-gradient(90deg,transparent,hsla(0,0%,100%,.7),transparent);content:\x22\x22;height:34.667vmin;position:absolute;top:.667vmin}\n@keyframes searchLights{0%{left:0}\n100%{left:calc(100% - ",[0,80],")}\n}.",[1],"layer-loading{background:url(https://st.gtimg.com/design/48266008c5683ad52c64239ab335697f.gif) no-repeat 50%;background-size:100%;display:none;height:4.8vmin;margin:9.333vmin auto 0;width:4.8vmin}\n.",[1],"show-loading .",[1],"layer-loading{display:block}\nwx-body,body{--color-blue:#3077ec;--color-red:#e63535;--color-green:#1caa3c;--color-gray:#7a8499;--color-orange:#ff891e;--color-link:#4774b3;--color-white:#fff;--color-heavygray:#262e40;--color-midgray-1:#475166;--color-midgray-2:#606980;--color-lightgray-1:#7a8499;--color-lightgray-2:#98a0b3;--color-primary:var(--color-blue);--color-primary-1:var(--color-blue);--color-primary-2:var(--color-blue);--text-color-0:#000;--text-color-1:var(--color-heavygray);--text-color-2:var(--color-midgray-1);--text-color-3:var(--color-midgray-2);--text-color-4:var(--color-lightgray-1);--text-color-5:var(--color-lightgray-2);--fill-1:#f5f6fa;--fill-2:#fff;--fill-3:#f5f6fa;--fill-4:#f1f7ff;--fill-5:#e6f0ff;--border-heavy:#dcdfe6;--border-light:#e9ebf0;--border-light2:#e9ebf0;--mask-1:rgba(0,0,0,.3);--mask-2:rgba(0,0,0,.6);--color-rise:#e63535;--color-drop:#1caa3c;--color-equal:#7a8499;--color-rise-2:#da6148;--color-drop-2:#55b163;--color-rise-bg1:#fcd6d6;--color-drop-bg1:#cff1d9;--color-rise-bg2:#fef5f5;--color-drop-bg2:#f3fbf5}\n[data-rise-drop-mode\x3dgreen-up-red-down] body,wx-body[data-rise-drop-mode\x3dgreen-up-red-down]{--color-rise-bg1:#cff1d9;--color-drop-bg1:#fcd6d6}\n[data-st-theme\x3dblack],[data-st-theme\x3ddark]{--color-blue:#3077ec;--color-red:#e63535;--color-green:#1caa3c;--color-gray:#7a8499;--color-orange:#ff891e;--color-link:#4774b3;--color-white:#f0f1f5;--color-heavygray:#f0f1f5;--color-midgray-1:#a7b0c4;--color-midgray-2:#a7b0c4;--color-lightgray-1:#7d88a1;--color-lightgray-2:#98a0b3;--color-primary:var(--color-blue);--color-primary-1:var(--color-blue);--color-primary-2:var(--color-blue);--text-color-0:#fff;--text-color-1:var(--color-heavygray);--text-color-2:var(--color-midgray-1);--text-color-3:var(--color-midgray-2);--text-color-4:var(--color-lightgray-1);--text-color-5:var(--color-lightgray-2);--fill-1:#000;--fill-2:#12161f;--fill-3:#171d28;--fill-4:#171d28;--fill-5:#202f40;--border-heavy:#262e40;--border-light:#191e27;--border-light2:#262e40;--mask-1:rgba(0,0,0,.3);--mask-2:rgba(0,0,0,.6);--color-rise:#e63535;--color-drop:#1caa3c;--color-equal:#7a8499;--color-rise-2:#da6148;--color-drop-2:#55b163;--color-rise-bg1:#482111;--color-drop-bg1:#0f3d21;--color-rise-bg2:#fef5f5;--color-drop-bg2:#f3fbf5}\n[data-rise-drop-mode\x3dgreen-up-red-down] body,wx-body[data-rise-drop-mode\x3dgreen-up-red-down]{--color-rise:#1caa3c;--color-drop:#e63535;--color-equal:#7a8499;--color-rise-2:#55b163;--color-drop-2:#da6148;--color-rise-bg1:#0f3d21;--color-drop-bg1:#482111;--color-rise-bg2:#f3fbf5;--color-drop-bg2:#fef5f5}\nbody::after{-webkit-animation:shadow-preload .1s;-webkit-animation-delay:3s;animation:shadow-preload .1s;animation-delay:3s;content:\x22\x22;left:-1000px;position:fixed;top:-1000px}\n@-webkit-keyframes shadow-preload{0%{background-image:url(https://cdn.dcloud.net.cn/img/shadow-grey.png)}\n100%{background-image:url(https://cdn.dcloud.net.cn/img/shadow-grey.png)}\n}@keyframes shadow-preload{0%{background-image:url(https://cdn.dcloud.net.cn/img/shadow-grey.png)}\n100%{background-image:url(https://cdn.dcloud.net.cn/img/shadow-grey.png)}\n}[bind-data-custom-hidden\x3d\x22true\x22],[data-custom-hidden\x3d\x22true\x22]{display:none!important}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./app.wxss:1:18598)",{path:"./app.wxss"})();;;}var __pageFrameEndTime__=Date.now();__mainPageFrameReady__();$gwx_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_0 || [];
function gz$gwx_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-60136c05']],[1,'choose-privacy-container']],[[2,'+'],[1,'skin-'],[[7],[3,'skin']]]]])
Z([3,'__l'])
Z([3,'__e'])
Z(z[2])
Z([3,'不授权'])
Z([3,'data-v-60136c05'])
Z([3,'授权'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'onConfirm']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'onCancel']]]]]]]]])
Z([[7],[3,'hasBottomBar']])
Z([1,true])
Z([[7],[3,'skin']])
Z([3,'信息授权'])
Z([[7],[3,'value']])
Z([3,'935bc4e2-1'])
Z([[4],[[5],[1,'default']]])
Z([[4],[[5],[[5],[[5],[1,'_div']],[1,'data-v-60136c05']],[1,'text-box']]])
Z([3,'由于您使用过腾讯自选股微信版，为方便您同步查看微信版添加过的自选，腾讯自选股申请获取您的自选股票授权信息，同意收集您的自选数据，用于在腾讯自选股APP、小程序和自选股微信版同步展示。'])
Z([3,'tip-bold-text tip-text _div data-v-60136c05'])
Z([3,'如您不同意授权，腾讯自选股APP/小程序将不会展示您在自选股微信版中的自选数据。'])
Z([3,'tip-text _div data-v-60136c05'])
Z([3,'腾讯自选股APP/小程序（腾讯科技（北京）有限公司，联系方式：zxg@tencent.com）腾讯自选股微信版（财付通支付科技有限公司，联系方式：0755-86013860）'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_0=true;
var x=['./components/ChoosePrivacyModal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_mz(z,'layer-modal',['bind:__l',1,'bind:cancel',1,'bind:confirm',2,'cancelButtonText',3,'class',4,'confirmButtonText',5,'data-event-opts',6,'hasBottomBar',7,'isAgreePrivacyAuthorization',8,'skin',9,'title',10,'visible',11,'vueId',12,'vueSlots',13],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',15,e,s,gg)
var fE=_oz(z,16,e,s,gg)
_(oD,fE)
var cF=_n('view')
_rz(z,cF,'class',17,e,s,gg)
var hG=_oz(z,18,e,s,gg)
_(cF,hG)
_(oD,cF)
var oH=_n('view')
_rz(z,oH,'class',19,e,s,gg)
var cI=_oz(z,20,e,s,gg)
_(oH,cI)
_(oD,oH)
_(xC,oD)
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/ChoosePrivacyModal.wxml'] = [$gwx_XC_0, './components/ChoosePrivacyModal.wxml'];else __wxAppCode__['components/ChoosePrivacyModal.wxml'] = $gwx_XC_0( './components/ChoosePrivacyModal.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/ChoosePrivacyModal.wxss'] = setCssToHead([".",[1],"text-box.",[1],"data-v-60136c05{color:var(--color-heavygray);font-size:4.267vmin;line-height:8.533vmin;max-height:113.333vmin;overflow-y:scroll;padding:0 4vmin 4.267vmin;text-align:justify}\n.",[1],"text-box .",[1],"blue.",[1],"data-v-60136c05{color:var(--color-link)}\n.",[1],"text-box .",[1],"bold.",[1],"data-v-60136c05{font-weight:600}\n.",[1],"text-box .",[1],"check-text.",[1],"data-v-60136c05{margin:1.6vmin 0}\n.",[1],"text-box .",[1],"tip-text.",[1],"data-v-60136c05{color:var(--color-lightgray-1);font-size:3.733vmin;line-height:6.133vmin;margin-top:1.067vmin}\n.",[1],"text-box .",[1],"tip-text.",[1],"tip-bold-text.",[1],"data-v-60136c05{color:var(--color-heavygray);font-weight:600}\n.",[1],"skin-black .",[1],"text-box.",[1],"data-v-60136c05{color:#a7b0c4}\n",],undefined,{path:"./components/ChoosePrivacyModal.wxss"});
}$gwx_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_1 || [];
function gz$gwx_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'false'])
Z([3,'modal-container _div data-v-0ffb3f8d'])
Z([[2,'!'],[[7],[3,'visible']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'content-container']],[1,'_div']],[1,'data-v-0ffb3f8d']],[[2,'?:'],[[7],[3,'hasBottomBar']],[1,'has-bottom-bar'],[1,'']]]])
Z([3,'title _div data-v-0ffb3f8d'])
Z([a,[[7],[3,'title']]])
Z([[7],[3,'showCloseBtn']])
Z([3,'__e'])
Z([3,'close-button _div data-v-0ffb3f8d'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'modal-content data-v-0ffb3f8d'])
Z([[6],[[7],[3,'$slots']],[3,'default']])
Z([3,'modal-content-text data-v-0ffb3f8d'])
Z([a,[[7],[3,'content']]])
Z([[7],[3,'showModalButtons']])
Z([3,'modal-buttons _div data-v-0ffb3f8d'])
Z([[7],[3,'showCancelButton']])
Z(z[7])
Z([3,'modal-button _div data-v-0ffb3f8d'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[7],[3,'cancelButtonText']]])
Z([[7],[3,'isAgreePrivacyAuthorization']])
Z(z[7])
Z([[4],[[5],[[5],[[5],[1,'data-v-0ffb3f8d']],[1,'modal-button']],[1,'active']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'agree-btn'])
Z([3,'agreePrivacyAuthorization'])
Z([a,[[7],[3,'confirmButtonText']]])
Z(z[7])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-0ffb3f8d']],[1,'modal-button']],[1,'active']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e3']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[25])
Z([a,z[27][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_1=true;
var x=['./components/LayerModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_1_1()
var lK=_mz(z,'view',['catchtouchmove',0,'class',1,'hidden',1],[],e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',3,e,s,gg)
var bO=_n('view')
_rz(z,bO,'class',4,e,s,gg)
var oP=_oz(z,5,e,s,gg)
_(bO,oP)
_(aL,bO)
var tM=_v()
_(aL,tM)
if(_oz(z,6,e,s,gg)){tM.wxVkey=1
var xQ=_mz(z,'view',['catchtap',7,'class',1,'data-event-opts',2],[],e,s,gg)
_(tM,xQ)
}
var oR=_n('view')
_rz(z,oR,'class',10,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,11,e,s,gg)){fS.wxVkey=1
var cT=_n('slot')
_(fS,cT)
}
else{fS.wxVkey=2
var hU=_n('view')
_rz(z,hU,'class',12,e,s,gg)
var oV=_oz(z,13,e,s,gg)
_(hU,oV)
_(fS,hU)
}
fS.wxXCkey=1
_(aL,oR)
var eN=_v()
_(aL,eN)
if(_oz(z,14,e,s,gg)){eN.wxVkey=1
var cW=_n('view')
_rz(z,cW,'class',15,e,s,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,16,e,s,gg)){oX.wxVkey=1
var aZ=_mz(z,'view',['catchtap',17,'class',1,'data-event-opts',2],[],e,s,gg)
var t1=_oz(z,20,e,s,gg)
_(aZ,t1)
_(oX,aZ)
}
var lY=_v()
_(cW,lY)
if(_oz(z,21,e,s,gg)){lY.wxVkey=1
var e2=_mz(z,'button',['catchtap',22,'class',1,'data-event-opts',2,'id',3,'openType',4],[],e,s,gg)
var b3=_oz(z,27,e,s,gg)
_(e2,b3)
_(lY,e2)
}
else{lY.wxVkey=2
var o4=_mz(z,'view',['catchtap',28,'class',1,'data-event-opts',2,'id',3],[],e,s,gg)
var x5=_oz(z,32,e,s,gg)
_(o4,x5)
_(lY,o4)
}
oX.wxXCkey=1
lY.wxXCkey=1
lY.wxXCkey=3
_(eN,cW)
}
tM.wxXCkey=1
eN.wxXCkey=1
eN.wxXCkey=3
_(lK,aL)
_(r,lK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/LayerModal/index.wxml'] = [$gwx_XC_1, './components/LayerModal/index.wxml'];else __wxAppCode__['components/LayerModal/index.wxml'] = $gwx_XC_1( './components/LayerModal/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/LayerModal/index.wxss'] = setCssToHead([".",[1],"modal-container.",[1],"data-v-0ffb3f8d{background-color:rgba(0,0,0,.6);bottom:0;color:#262e40;height:100%;left:0;position:fixed;width:100%;z-index:500}\n.",[1],"content-container.",[1],"data-v-0ffb3f8d{background-color:#fff;border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin;bottom:0;color:#262e40;padding-bottom:6.667vmin;position:absolute;width:100%}\n.",[1],"skin-black .",[1],"content-container.",[1],"data-v-0ffb3f8d{background-color:#171d28;color:#f0f1f5}\n.",[1],"content-container .",[1],"title.",[1],"data-v-0ffb3f8d{font-family:PingFangSC-Semibold;font-size:4.8vmin;font-weight:700;height:15.2vmin;line-height:15.2vmin;position:relative;text-align:center}\n.",[1],"content-container .",[1],"close-button.",[1],"data-v-0ffb3f8d{background-image:url(https://st.gtimg.com/design/a6d00cd9b7bf647bebda9875bd5b1301.png);background-position:50%;background-repeat:no-repeat;background-size:2.667vmin 2.667vmin;height:5.867vmin;position:absolute;right:2.4vmin;top:4.533vmin;width:5.867vmin}\n.",[1],"content-container .",[1],"modal-content-text.",[1],"data-v-0ffb3f8d{color:var(--color-heavygray);font-size:3.733vmin;line-height:6.133vmin;max-height:30.667vmin;overflow-y:scroll;padding:1.6vmin 4vmin 3.2vmin;text-align:justify}\n.",[1],"skin-black .",[1],"content-container .",[1],"modal-content-text.",[1],"data-v-0ffb3f8d{color:#a7b0c4}\n.",[1],"content-container .",[1],"modal-buttons.",[1],"data-v-0ffb3f8d{display:flex;font-size:4.267vmin;margin-bottom:2.133vmin;padding:0 4vmin}\n.",[1],"content-container .",[1],"modal-buttons .",[1],"modal-button.",[1],"data-v-0ffb3f8d{border:.267vmin solid var(--color-red);border-radius:1.067vmin;box-sizing:border-box;color:var(--color-red);font-size:4.267vmin;font-weight:500;height:11.733vmin;line-height:11.733vmin;margin-right:4vmin;text-align:center;width:44.4vmin}\n.",[1],"content-container .",[1],"modal-buttons .",[1],"modal-button.",[1],"data-v-0ffb3f8d:last-child{background-color:var(--color-red);color:#fff;margin-right:0;opacity:.5}\n.",[1],"content-container .",[1],"modal-buttons .",[1],"modal-button:last-child.active.data-v-0ffb3f8d{opacity:1}\n",],undefined,{path:"./components/LayerModal/index.wxss"});
}$gwx_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_2 || [];
function gz$gwx_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal-container data-v-989579a0'])
Z([[2,'!'],[[7],[3,'i_visible']]])
Z([3,'modal-mask data-v-989579a0'])
Z([3,'modal-box data-v-989579a0'])
Z([[7],[3,'title']])
Z([3,'modal-title t-36 data-v-989579a0'])
Z([a,[[7],[3,'i_title']]])
Z([[6],[[7],[3,'$slots']],[3,'default']])
Z([3,'modal-content data-v-989579a0'])
Z([3,'modal-content-text data-v-989579a0'])
Z([a,[[7],[3,'i_content']]])
Z([3,'modal-buttons data-v-989579a0'])
Z([[6],[[7],[3,'$slots']],[3,'btns']])
Z([3,'btns'])
Z([3,'i_showCancelButton'])
Z([3,'__e'])
Z([3,'modal-button-item modal-button-cancel border-right data-v-989579a0'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'cancel']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'i_cancelButtonText']]],[1,'']]])
Z([3,'i_showConfirmButton'])
Z(z[15])
Z([3,'modal-button-item modal-button-confirm data-v-989579a0'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'confirm']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'i_confirmButtonText']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_2=true;
var x=['./components/Modal/Modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_2_1()
var f7=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var c8=_n('view')
_rz(z,c8,'class',2,e,s,gg)
_(f7,c8)
var h9=_n('view')
_rz(z,h9,'class',3,e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,4,e,s,gg)){o0.wxVkey=1
var oBB=_n('view')
_rz(z,oBB,'class',5,e,s,gg)
var lCB=_oz(z,6,e,s,gg)
_(oBB,lCB)
_(o0,oBB)
}
var cAB=_v()
_(h9,cAB)
if(_oz(z,7,e,s,gg)){cAB.wxVkey=1
var aDB=_n('slot')
_(cAB,aDB)
}
else{cAB.wxVkey=2
var tEB=_n('view')
_rz(z,tEB,'class',8,e,s,gg)
var eFB=_n('view')
_rz(z,eFB,'class',9,e,s,gg)
var bGB=_oz(z,10,e,s,gg)
_(eFB,bGB)
_(tEB,eFB)
_(cAB,tEB)
}
var oHB=_n('view')
_rz(z,oHB,'class',11,e,s,gg)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,12,e,s,gg)){xIB.wxVkey=1
var oJB=_n('slot')
_rz(z,oJB,'name',13,e,s,gg)
_(xIB,oJB)
}
else{xIB.wxVkey=2
var fKB=_v()
_(xIB,fKB)
if(_oz(z,14,e,s,gg)){fKB.wxVkey=1
var hMB=_mz(z,'view',['bindtap',15,'class',1,'data-event-opts',2],[],e,s,gg)
var oNB=_oz(z,18,e,s,gg)
_(hMB,oNB)
_(fKB,hMB)
}
var cLB=_v()
_(xIB,cLB)
if(_oz(z,19,e,s,gg)){cLB.wxVkey=1
var cOB=_mz(z,'view',['bindtap',20,'class',1,'data-event-opts',2],[],e,s,gg)
var oPB=_oz(z,23,e,s,gg)
_(cOB,oPB)
_(cLB,cOB)
}
fKB.wxXCkey=1
cLB.wxXCkey=1
}
xIB.wxXCkey=1
_(h9,oHB)
o0.wxXCkey=1
cAB.wxXCkey=1
_(f7,h9)
_(r,f7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/Modal/Modal.wxml'] = [$gwx_XC_2, './components/Modal/Modal.wxml'];else __wxAppCode__['components/Modal/Modal.wxml'] = $gwx_XC_2( './components/Modal/Modal.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/Modal/Modal.wxss'] = setCssToHead([".",[1],"modal-container.",[1],"data-v-989579a0{height:100%;left:0;position:fixed;top:0;width:100%;z-index:10}\n.",[1],"modal-container .",[1],"modal-mask.",[1],"data-v-989579a0{background:#000;height:100%;opacity:.5;width:100%}\n.",[1],"modal-container .",[1],"modal-box.",[1],"data-v-989579a0{background:#fff;border-radius:2.133vmin;left:10vmin;overflow:hidden;position:absolute;top:61.333vmin;width:80vmin}\n.",[1],"modal-container .",[1],"modal-title.",[1],"data-v-989579a0{font-size:4.8vmin;font-weight:500;padding-top:5.067vmin;text-align:center}\n.",[1],"modal-container .",[1],"modal-content.",[1],"data-v-989579a0{color:#262e40;font-size:3.733vmin;line-height:6.4vmin;padding:4.133vmin 6.4vmin;position:relative}\n.",[1],"modal-container .",[1],"modal-content .",[1],"modal-content-text.",[1],"data-v-989579a0{text-align:justify}\n.",[1],"modal-container .",[1],"modal-content.",[1],"data-v-989579a0:after{border-bottom:.133vmin solid #e5e5e5;bottom:0;content:\x22\x22;left:-50%;position:absolute;transform:scale(.5);width:200%}\n.",[1],"modal-container .",[1],"modal-buttons.",[1],"data-v-989579a0{color:#353535;display:flex;font-size:4.8vmin;height:13.067vmin;line-height:13.067vmin;position:relative;text-align:center;width:80vmin}\n.",[1],"modal-container .",[1],"modal-buttons .",[1],"modal-button-item.",[1],"data-v-989579a0{flex:1}\n.",[1],"modal-container .",[1],"modal-buttons .",[1],"modal-button-cancel.",[1],"data-v-989579a0{color:#353535;position:relative}\n.",[1],"modal-container .",[1],"modal-buttons .",[1],"modal-button-cancel.",[1],"data-v-989579a0:after{border-right:.133vmin solid #e5e5e5;content:\x22\x22;height:200%;position:absolute;right:0;top:-50%;transform:scale(.5)}\n.",[1],"modal-container .",[1],"modal-buttons .",[1],"modal-button-confirm.",[1],"data-v-989579a0{color:#02bb00}\n",],undefined,{path:"./components/Modal/Modal.wxss"});
}$gwx_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];
function gz$gwx_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'privacy-container _div data-v-5185e5ce'])
Z([3,'__l'])
Z([3,'__e'])
Z(z[2])
Z([3,'不同意'])
Z([3,'data-v-5185e5ce'])
Z([3,'同意并继续'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'onConfirm']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'onCancel']]]]]]]]])
Z([1,true])
Z(z[8])
Z([3,'欢迎使用'])
Z([[7],[3,'value']])
Z([3,'1407b1a1-1'])
Z([[4],[[5],[1,'default']]])
Z([[4],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5185e5ce']],[1,'text-box']]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'initDesc']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_3=true;
var x=['./components/PortfolioSyncModal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_3_1()
var aRB=_n('view')
_rz(z,aRB,'class',0,e,s,gg)
var tSB=_mz(z,'layer-modal',['bind:__l',1,'bind:cancel',1,'bind:confirm',2,'cancelButtonText',3,'class',4,'confirmButtonText',5,'data-event-opts',6,'hasBottomBar',7,'isAgreePrivacyAuthorization',8,'title',9,'visible',10,'vueId',11,'vueSlots',12],[],e,s,gg)
var eTB=_n('view')
_rz(z,eTB,'class',14,e,s,gg)
var bUB=_oz(z,15,e,s,gg)
_(eTB,bUB)
_(tSB,eTB)
_(aRB,tSB)
_(r,aRB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/PortfolioSyncModal.wxml'] = [$gwx_XC_3, './components/PortfolioSyncModal.wxml'];else __wxAppCode__['components/PortfolioSyncModal.wxml'] = $gwx_XC_3( './components/PortfolioSyncModal.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/PortfolioSyncModal.wxss'] = setCssToHead([".",[1],"text-box.",[1],"data-v-5185e5ce{color:var(--color-heavygray);font-size:4.267vmin;line-height:8.533vmin;max-height:113.333vmin;overflow-y:scroll;padding:0 4vmin 4.267vmin;text-align:justify}\n.",[1],"text-box .",[1],"blue.",[1],"data-v-5185e5ce{color:var(--color-link);font-family:PingFangSC-Semibold}\n.",[1],"text-box .",[1],"bold.",[1],"data-v-5185e5ce{font-weight:600}\n.",[1],"text-box .",[1],"check-text.",[1],"data-v-5185e5ce{align-items:baseline;display:flex;margin:1.6vmin 0}\n.",[1],"text-box .",[1],"check-box.",[1],"data-v-5185e5ce{height:3.733vmin;margin-right:2.133vmin;position:relative;width:5.867vmin}\n.",[1],"text-box .",[1],"check-box .",[1],"check-box-check.",[1],"data-v-5185e5ce{height:1.467vmin;width:2.133vmin}\n.",[1],"text-box .",[1],"check-box .",[1],"check-box-inner.",[1],"data-v-5185e5ce{align-items:center;border:.267vmin solid #98a0b3;border-radius:50%;box-sizing:border-box;display:flex;height:3.733vmin;justify-content:center;left:0;margin-top:.267vmin;position:absolute;top:0;width:3.733vmin;z-index:1}\n.",[1],"text-box .",[1],"tip-box.",[1],"data-v-5185e5ce{margin-top:3.2vmin}\n.",[1],"text-box .",[1],"tip-text.",[1],"data-v-5185e5ce{color:var(--color-lightgray-1);font-size:3.733vmin;line-height:6.133vmin}\n.",[1],"skin-black .",[1],"text-box.",[1],"data-v-5185e5ce{color:#a7b0c4}\n",],undefined,{path:"./components/PortfolioSyncModal.wxss"});
}$gwx_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_4 || [];
function gz$gwx_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'privacy-modal data-v-057bd712'])
Z([3,'温馨提示'])
Z([[7],[3,'isShow']])
Z([3,'33daecc4-1'])
Z([[4],[[5],[[5],[1,'default']],[1,'btns']]])
Z([3,'btn-container _div data-v-057bd712'])
Z([3,'btns'])
Z([3,'__e'])
Z([3,'mp-dialog__button mp-dialog__cancel border--right data-v-057bd712'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'handlePrivacyCancel']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'拒绝'])
Z(z[8])
Z([3,'mp-dialog__button mp-dialog__confirm active data-v-057bd712'])
Z([[4],[[5],[[4],[[5],[[5],[1,'agreeprivacyauthorization']],[[4],[[5],[[4],[[5],[[5],[1,'handlePrivacyConfirm']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'mp-privacy-agree-btn'])
Z([3,'agreePrivacyAuthorization'])
Z([3,'同意'])
Z([3,'mp-dialog__message _div data-v-057bd712'])
Z([3,'modal-content _div data-v-057bd712'])
Z([3,'modal-content-text _div data-v-057bd712'])
Z([3,'_p data-v-057bd712'])
Z([3,'为更好地提供证券服务，请您仔细阅读'])
Z(z[8])
Z([3,'link _span data-v-057bd712'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'handleProtocolClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'protocolName']]],[1,'']]])
Z([3,'。'])
Z(z[21])
Z([3,'如您同意，请点击“同意”。若点击“拒绝”可能无法使用相关证券服务。'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_4=true;
var x=['./components/PrivacyDialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_4_1()
var xWB=_mz(z,'modal',['bind:__l',0,'class',1,'title',1,'visible',2,'vueId',3,'vueSlots',4],[],e,s,gg)
var oXB=_mz(z,'view',['class',6,'slot',1],[],e,s,gg)
var fYB=_mz(z,'button',['bindtap',8,'class',1,'data-event-opts',2],[],e,s,gg)
var cZB=_oz(z,11,e,s,gg)
_(fYB,cZB)
_(oXB,fYB)
var h1B=_mz(z,'button',['bindagreeprivacyauthorization',12,'class',1,'data-event-opts',2,'id',3,'openType',4],[],e,s,gg)
var o2B=_oz(z,17,e,s,gg)
_(h1B,o2B)
_(oXB,h1B)
_(xWB,oXB)
var c3B=_n('view')
_rz(z,c3B,'class',18,e,s,gg)
var o4B=_n('view')
_rz(z,o4B,'class',19,e,s,gg)
var l5B=_n('view')
_rz(z,l5B,'class',20,e,s,gg)
var a6B=_n('view')
_rz(z,a6B,'class',21,e,s,gg)
var t7B=_oz(z,22,e,s,gg)
_(a6B,t7B)
var e8B=_mz(z,'label',['bindtap',23,'class',1,'data-event-opts',2],[],e,s,gg)
var b9B=_oz(z,26,e,s,gg)
_(e8B,b9B)
_(a6B,e8B)
var o0B=_oz(z,27,e,s,gg)
_(a6B,o0B)
_(l5B,a6B)
var xAC=_n('view')
_rz(z,xAC,'class',28,e,s,gg)
var oBC=_oz(z,29,e,s,gg)
_(xAC,oBC)
_(l5B,xAC)
_(o4B,l5B)
_(c3B,o4B)
_(xWB,c3B)
_(r,xWB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/PrivacyDialog/index.wxml'] = [$gwx_XC_4, './components/PrivacyDialog/index.wxml'];else __wxAppCode__['components/PrivacyDialog/index.wxml'] = $gwx_XC_4( './components/PrivacyDialog/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/PrivacyDialog/index.wxss'] = setCssToHead([".",[1],"privacy-modal .",[1],"link.",[1],"data-v-057bd712{color:#3077ec}\n.",[1],"privacy-modal .",[1],"modal-content.",[1],"data-v-057bd712{color:#262e40;font-size:3.733vmin;line-height:6.4vmin;padding:4.133vmin 6.4vmin;position:relative}\n.",[1],"privacy-modal .",[1],"modal-content .",[1],"modal-content-text.",[1],"data-v-057bd712{text-align:justify}\n.",[1],"privacy-modal .",[1],"modal-content.",[1],"data-v-057bd712:after{border-bottom:.133vmin solid #e5e5e5;bottom:0;content:\x22\x22;left:-50%;position:absolute;transform:scale(.5);width:200%}\n.",[1],"privacy-modal .",[1],"btn-container.",[1],"data-v-057bd712{display:flex;flex-direction:row;height:13.067vmin;width:100%}\n.",[1],"privacy-modal .",[1],"btn-container .",[1],"mp-dialog__button.",[1],"data-v-057bd712{align-items:center;background-color:#fff;border-radius:0;color:#262e40;display:flex;flex:1;font-size:4.8vmin;font-weight:500;justify-content:center}\n.",[1],"privacy-modal .",[1],"btn-container .",[1],"mp-dialog__button.",[1],"data-v-057bd712::after{border:none}\n.",[1],"privacy-modal .",[1],"btn-container .",[1],"border--right.",[1],"data-v-057bd712{border-right:.133vmin solid #e5e5e5}\n.",[1],"privacy-modal .",[1],"btn-container .",[1],"mp-dialog__confirm.",[1],"active.",[1],"data-v-057bd712{color:#3077ec}\n",],undefined,{path:"./components/PrivacyDialog/index.wxss"});
}$gwx_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_5 || [];
function gz$gwx_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tab.propObserver'])
Z([[4],[[5],[[5],[[5],[1,'_div']],[[7],[3,'type']]],[1,'tab-wrapper']]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'st-tab-bar']],[1,'_div']],[1,'vue-ref']],[[2,'?:'],[[7],[3,'border']],[1,'border-bottom'],[1,'']]],[[7],[3,'type']]]])
Z([3,'nav'])
Z([3,'index'])
Z([3,'tab'])
Z([[7],[3,'tabs']])
Z(z[4])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[1,'_div']],[1,'st-tab']],[[2,'?:'],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]],[1,'active'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'clickTab']],[[4],[[5],[[7],[3,'index']]]]]]]]]]]])
Z([3,'_span'])
Z([a,[[7],[3,'tab']]])
Z([3,'st-tab-last _div'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_5=true;
var x=['./components/TabBar/TabBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_5_1()
var cDC=_mz(z,'view',['change:value',0,'class',1],[],e,s,gg)
var hEC=_mz(z,'view',['class',2,'data-ref',1],[],e,s,gg)
var oFC=_v()
_(hEC,oFC)
var cGC=function(lIC,oHC,aJC,gg){
var eLC=_mz(z,'view',['bindtap',8,'class',1,'data-event-opts',2],[],lIC,oHC,gg)
var bMC=_n('label')
_rz(z,bMC,'class',11,lIC,oHC,gg)
var oNC=_oz(z,12,lIC,oHC,gg)
_(bMC,oNC)
_(eLC,bMC)
_(aJC,eLC)
return aJC
}
oFC.wxXCkey=2
_2z(z,6,cGC,e,s,gg,oFC,'tab','index','index')
var xOC=_n('view')
_rz(z,xOC,'class',13,e,s,gg)
_(hEC,xOC)
_(cDC,hEC)
_(r,cDC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/TabBar/TabBar.wxml'] = [$gwx_XC_5, './components/TabBar/TabBar.wxml'];else __wxAppCode__['components/TabBar/TabBar.wxml'] = $gwx_XC_5( './components/TabBar/TabBar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/TabBar/TabBar.wxss'] = setCssToHead(["::-webkit-scrollbar{display:none}\n.",[1],"tab-wrapper{width:100%}\n.",[1],"tab-wrapper .",[1],"st-tab-bar{-webkit-overflow-scrolling:touch;background-color:#fff;display:-webkit-box;font-size:4vmin;height:9.6vmin;line-height:9.6vmin;overflow:hidden;overflow-x:auto;position:relative}\n.",[1],"tab-wrapper .",[1],"st-tab-bar.",[1],"border-bottom{border-bottom:.133vmin solid #e9ebf0}\n.",[1],"tab-wrapper .",[1],"st-tab-bar.",[1],"font .",[1],"st-tab.",[1],"active{color:#3077ec;font-size:5.6vmin;font-weight:500;position:relative;top:-.267vmin}\n.",[1],"tab-wrapper .",[1],"st-tab-bar.",[1],"slider .",[1],"st-tab.",[1],"active{color:#262e40;font-weight:500}\n.",[1],"tab-wrapper .",[1],"st-tab-bar.",[1],"slider .",[1],"st-tab.",[1],"active:before{background-color:#3077ec;border-radius:.8vmin;bottom:.533vmin;content:\x22\x22;height:.8vmin;left:50%;position:absolute;transform:translateX(-50%);width:3.2vmin}\n.",[1],"tab-wrapper .",[1],"st-tab{-webkit-box-flex:1;color:#475166;padding:0 3.2vmin;position:relative;text-align:center}\n.",[1],"tab-wrapper .",[1],"st-tab:first-child{padding-left:4vmin}\n.",[1],"tab-wrapper .",[1],"st-tab-last{padding-right:.8vmin}\n.",[1],"skin-black .",[1],"st-tab-bar{background-color:#1d2228;border-bottom-color:#1d2127}\n.",[1],"skin-black .",[1],"st-tab-bar .",[1],"st-tab{color:#f0f1f5}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/TabBar/TabBar.wxss:1:1)",{path:"./components/TabBar/TabBar.wxss"});
}$gwx_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([3,'tab-host _div'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_6=true;
var x=['./components/TabHost.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_6_1()
var fQC=_n('view')
_rz(z,fQC,'class',0,e,s,gg)
var cRC=_n('slot')
_(fQC,cRC)
_(r,fQC)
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/TabHost.wxml'] = [$gwx_XC_6, './components/TabHost.wxml'];else __wxAppCode__['components/TabHost.wxml'] = $gwx_XC_6( './components/TabHost.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/TabHost.wxss'] = setCssToHead([],undefined,{path:"./components/TabHost.wxss"});
}$gwx_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_7 || [];
function gz$gwx_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tab-view _div'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_7=true;
var x=['./components/TabView.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_7_1()
var oTC=_n('view')
_rz(z,oTC,'class',0,e,s,gg)
var cUC=_n('slot')
_(oTC,cUC)
_(r,oTC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/TabView.wxml'] = [$gwx_XC_7, './components/TabView.wxml'];else __wxAppCode__['components/TabView.wxml'] = $gwx_XC_7( './components/TabView.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/TabView.wxss'] = setCssToHead([],undefined,{path:"./components/TabView.wxss"});
}$gwx_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_8 || [];
function gz$gwx_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'plugin-wrap data-v-02930b06'])
Z([[7],[3,'canZhangshangRender']])
Z([3,'__l'])
Z([3,'__e'])
Z([[7],[3,'brokerCode']])
Z([3,'data-v-02930b06'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^assetFinish']],[[4],[[5],[[4],[[5],[1,'handleAssetFinish']]]]]]]]])
Z([[7],[3,'isCurrentBroker']])
Z([3,'3f5c37fe-1'])
Z([[7],[3,'canHualinRender']])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z([3,'3f5c37fe-2'])
Z([[2,'!'],[[7],[3,'assetFinished']]])
Z(z[2])
Z(z[5])
Z([3,'3f5c37fe-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_8=true;
var x=['./components/accountBrokerAsset.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_8_1()
var lWC=_n('view')
_rz(z,lWC,'class',0,e,s,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,1,e,s,gg)){aXC.wxVkey=1
var b1C=_mz(z,'zhao-shang',['bind:__l',2,'bind:assetFinish',1,'brokerCode',2,'class',3,'data-event-opts',4,'isCurrentBroker',5,'vueId',6],[],e,s,gg)
_(aXC,b1C)
}
var tYC=_v()
_(lWC,tYC)
if(_oz(z,9,e,s,gg)){tYC.wxVkey=1
var o2C=_mz(z,'hua-lin',['bind:__l',10,'bind:assetFinish',1,'brokerCode',2,'class',3,'data-event-opts',4,'isCurrentBroker',5,'vueId',6],[],e,s,gg)
_(tYC,o2C)
}
var eZC=_v()
_(lWC,eZC)
if(_oz(z,17,e,s,gg)){eZC.wxVkey=1
var x3C=_mz(z,'broker-asset-plugin-place-holder',['bind:__l',18,'class',1,'vueId',2],[],e,s,gg)
_(eZC,x3C)
}
aXC.wxXCkey=1
aXC.wxXCkey=3
tYC.wxXCkey=1
tYC.wxXCkey=3
eZC.wxXCkey=1
eZC.wxXCkey=3
_(r,lWC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/accountBrokerAsset.wxml'] = [$gwx_XC_8, './components/accountBrokerAsset.wxml'];else __wxAppCode__['components/accountBrokerAsset.wxml'] = $gwx_XC_8( './components/accountBrokerAsset.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/accountBrokerAsset.wxss'] = setCssToHead([".",[1],"plugin-wrap.",[1],"data-v-02930b06{height:37.867vmin;position:relative}\n",],undefined,{path:"./components/accountBrokerAsset.wxss"});
}$gwx_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_9 || [];
function gz$gwx_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-ca26b914'])
Z([[7],[3,'isMaintain']])
Z([3,'maintain-container _div data-v-ca26b914'])
Z([3,'__l'])
Z([3,'data-v-ca26b914'])
Z([[7],[3,'skin']])
Z([3,'券商维护中，数据暂未同步'])
Z([3,'0be58feb-1'])
Z([[7],[3,'isHuaLin']])
Z(z[3])
Z(z[4])
Z([[7],[3,'swiperHeight']])
Z([[7],[3,'tabInfo']])
Z([[7],[3,'isVisible']])
Z([3,'0be58feb-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_9=true;
var x=['./components/brokerAssetHoldStock.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_9_1()
var f5C=_n('view')
_rz(z,f5C,'class',0,e,s,gg)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,1,e,s,gg)){c6C.wxVkey=1
var h7C=_n('view')
_rz(z,h7C,'class',2,e,s,gg)
var o8C=_mz(z,'empty',['bind:__l',3,'class',1,'skin',2,'text',3,'vueId',4],[],e,s,gg)
_(h7C,o8C)
_(c6C,h7C)
}
else{c6C.wxVkey=2
var c9C=_v()
_(c6C,c9C)
if(_oz(z,8,e,s,gg)){c9C.wxVkey=1
var o0C=_mz(z,'hua-lin',['bind:__l',9,'class',1,'containerHeight',2,'tabInfo',3,'visible',4,'vueId',5],[],e,s,gg)
_(c9C,o0C)
}
c9C.wxXCkey=1
c9C.wxXCkey=3
}
c6C.wxXCkey=1
c6C.wxXCkey=3
c6C.wxXCkey=3
_(r,f5C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/brokerAssetHoldStock.wxml'] = [$gwx_XC_9, './components/brokerAssetHoldStock.wxml'];else __wxAppCode__['components/brokerAssetHoldStock.wxml'] = $gwx_XC_9( './components/brokerAssetHoldStock.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/brokerAssetHoldStock.wxss'] = setCssToHead([".",[1],"maintain-container.",[1],"data-v-ca26b914{background-color:var(--fill-2);padding:48px 0}\n",],undefined,{path:"./components/brokerAssetHoldStock.wxss"});
}$gwx_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_10 || [];
function gz$gwx_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'container']],[1,'common-trace-light']],[1,'_div']],[1,'data-v-57653b44']],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'broker-asset']],[1,'long'],[1,'']]]])
Z([3,'top _div data-v-57653b44'])
Z([3,'circle _div data-v-57653b44'])
Z([3,'cricle-right _div data-v-57653b44'])
Z([3,'circle-right-top _div data-v-57653b44'])
Z([3,'circle-right-bottom _div data-v-57653b44'])
Z([3,'bottom _div data-v-57653b44'])
Z([3,'bottom-left _div data-v-57653b44'])
Z([3,'bottom-left-top _div data-v-57653b44'])
Z([3,'bottom-left-bottom _div data-v-57653b44'])
Z([3,'bottom-right _div data-v-57653b44'])
Z([3,'bottom-right-top _div data-v-57653b44'])
Z([3,'bottom-right-bottom _div data-v-57653b44'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_10=true;
var x=['./components/brokerAssetPluginPlaceHolder.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_10_1()
var aBD=_n('view')
_rz(z,aBD,'class',0,e,s,gg)
var tCD=_n('view')
_rz(z,tCD,'class',1,e,s,gg)
var eDD=_n('view')
_rz(z,eDD,'class',2,e,s,gg)
_(tCD,eDD)
var bED=_n('view')
_rz(z,bED,'class',3,e,s,gg)
var oFD=_n('view')
_rz(z,oFD,'class',4,e,s,gg)
_(bED,oFD)
var xGD=_n('view')
_rz(z,xGD,'class',5,e,s,gg)
_(bED,xGD)
_(tCD,bED)
_(aBD,tCD)
var oHD=_n('view')
_rz(z,oHD,'class',6,e,s,gg)
var fID=_n('view')
_rz(z,fID,'class',7,e,s,gg)
var cJD=_n('view')
_rz(z,cJD,'class',8,e,s,gg)
_(fID,cJD)
var hKD=_n('view')
_rz(z,hKD,'class',9,e,s,gg)
_(fID,hKD)
_(oHD,fID)
var oLD=_n('view')
_rz(z,oLD,'class',10,e,s,gg)
var cMD=_n('view')
_rz(z,cMD,'class',11,e,s,gg)
_(oLD,cMD)
var oND=_n('view')
_rz(z,oND,'class',12,e,s,gg)
_(oLD,oND)
_(oHD,oLD)
_(aBD,oHD)
_(r,aBD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/brokerAssetPluginPlaceHolder.wxml'] = [$gwx_XC_10, './components/brokerAssetPluginPlaceHolder.wxml'];else __wxAppCode__['components/brokerAssetPluginPlaceHolder.wxml'] = $gwx_XC_10( './components/brokerAssetPluginPlaceHolder.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/brokerAssetPluginPlaceHolder.wxss'] = setCssToHead([".",[1],"container.",[1],"data-v-57653b44{background-color:#fff;border-radius:",[0,16],";bottom:0;box-shadow:0 ",[0,16]," ",[0,16]," rgba(0,0,0,.04);box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;left:0;min-height:",[0,270],";padding:",[0,32]," ",[0,24],";position:absolute;right:0;top:0}\n.",[1],"container.",[1],"long.",[1],"data-v-57653b44{width:",[0,702],"}\n.",[1],"container .",[1],"circle.",[1],"data-v-57653b44{border-radius:50%;height:",[0,72],";margin-right:",[0,20],";width:",[0,72],"}\n.",[1],"container .",[1],"circle-right-top.",[1],"data-v-57653b44{height:",[0,36],";margin-bottom:",[0,16],";width:",[0,154],"}\n.",[1],"container .",[1],"circle-right-bottom.",[1],"data-v-57653b44{height:",[0,24],";width:",[0,92],"}\n.",[1],"container .",[1],"top.",[1],"data-v-57653b44{display:flex}\n.",[1],"container .",[1],"bottom.",[1],"data-v-57653b44{display:flex;justify-content:space-between}\n.",[1],"container .",[1],"bottom-right.",[1],"data-v-57653b44{align-items:flex-end;display:flex;flex-direction:column}\n.",[1],"container .",[1],"bottom-left-top.",[1],"data-v-57653b44,.",[1],"container .",[1],"bottom-right-top.",[1],"data-v-57653b44{height:",[0,24],";margin-bottom:",[0,16],";width:",[0,92],"}\n.",[1],"container .",[1],"bottom-left-bottom.",[1],"data-v-57653b44,.",[1],"container .",[1],"bottom-right-bottom.",[1],"data-v-57653b44{height:",[0,48],";width:",[0,204],"}\n.",[1],"container .",[1],"bottom-left-bottom.",[1],"data-v-57653b44,.",[1],"container .",[1],"bottom-left-top.",[1],"data-v-57653b44,.",[1],"container .",[1],"bottom-right-bottom.",[1],"data-v-57653b44,.",[1],"container .",[1],"bottom-right-top.",[1],"data-v-57653b44,.",[1],"container .",[1],"circle-right-bottom.",[1],"data-v-57653b44,.",[1],"container .",[1],"circle-right-top.",[1],"data-v-57653b44,.",[1],"container .",[1],"circle.",[1],"data-v-57653b44{background:#f5f6fa}\n",],undefined,{path:"./components/brokerAssetPluginPlaceHolder.wxss"});
}$gwx_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_11 || [];
function gz$gwx_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container data-v-b7525bac'])
Z([[2,'&&'],[[7],[3,'isSupportBrokerPlugin']],[[2,'!'],[[7],[3,'isMaintain']]]])
Z([3,'data-v-b7525bac'])
Z([[7],[3,'isZhaoShang']])
Z([3,'__l'])
Z(z[2])
Z([3,'79df0157-1'])
Z([[7],[3,'isHuaLin']])
Z(z[4])
Z(z[2])
Z([3,'79df0157-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_11=true;
var x=['./components/brokerPassword.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_11_1()
var aPD=_n('view')
_rz(z,aPD,'class',0,e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,1,e,s,gg)){tQD.wxVkey=1
var eRD=_n('view')
_rz(z,eRD,'class',2,e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,3,e,s,gg)){bSD.wxVkey=1
var xUD=_mz(z,'zhao-shang',['bind:__l',4,'class',1,'vueId',2],[],e,s,gg)
_(bSD,xUD)
}
var oTD=_v()
_(eRD,oTD)
if(_oz(z,7,e,s,gg)){oTD.wxVkey=1
var oVD=_mz(z,'hua-lin',['bind:__l',8,'class',1,'vueId',2],[],e,s,gg)
_(oTD,oVD)
}
bSD.wxXCkey=1
bSD.wxXCkey=3
oTD.wxXCkey=1
oTD.wxXCkey=3
_(tQD,eRD)
}
tQD.wxXCkey=1
tQD.wxXCkey=3
_(r,aPD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/brokerPassword.wxml'] = [$gwx_XC_11, './components/brokerPassword.wxml'];else __wxAppCode__['components/brokerPassword.wxml'] = $gwx_XC_11( './components/brokerPassword.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/brokerPassword.wxss'] = setCssToHead([],undefined,{path:"./components/brokerPassword.wxss"});
}$gwx_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_12 || [];
function gz$gwx_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container _div data-v-79084304'])
Z([[7],[3,'isMaintain']])
Z([3,'__l'])
Z([[6],[[7],[3,'highestPriorityDealer']],[3,'code']])
Z([3,'data-v-79084304'])
Z([3,'maintain'])
Z([3,'15caf682-1'])
Z([[7],[3,'isZhaoShang']])
Z(z[2])
Z(z[4])
Z([3,'15caf682-2'])
Z([[7],[3,'isHuaLin']])
Z(z[2])
Z(z[4])
Z([3,'15caf682-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_12=true;
var x=['./components/brokerPlugin.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_12_1()
var cXD=_n('view')
_rz(z,cXD,'class',0,e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,1,e,s,gg)){hYD.wxVkey=1
var oZD=_mz(z,'system-error',['bind:__l',2,'broker',1,'class',2,'reason',3,'vueId',4],[],e,s,gg)
_(hYD,oZD)
}
else{hYD.wxVkey=2
var c1D=_v()
_(hYD,c1D)
if(_oz(z,7,e,s,gg)){c1D.wxVkey=1
var l3D=_mz(z,'zhao-shang',['bind:__l',8,'class',1,'vueId',2],[],e,s,gg)
_(c1D,l3D)
}
var o2D=_v()
_(hYD,o2D)
if(_oz(z,11,e,s,gg)){o2D.wxVkey=1
var a4D=_mz(z,'hua-lin',['bind:__l',12,'class',1,'vueId',2],[],e,s,gg)
_(o2D,a4D)
}
c1D.wxXCkey=1
c1D.wxXCkey=3
o2D.wxXCkey=1
o2D.wxXCkey=3
}
hYD.wxXCkey=1
hYD.wxXCkey=3
hYD.wxXCkey=3
_(r,cXD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/brokerPlugin.wxml'] = [$gwx_XC_12, './components/brokerPlugin.wxml'];else __wxAppCode__['components/brokerPlugin.wxml'] = $gwx_XC_12( './components/brokerPlugin.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/brokerPlugin.wxss'] = setCssToHead([".",[1],"page-container.",[1],"data-v-6ea71953{--color-blue:#3077ec;--color-red:#e63535;--color-primary:var(--color-blue);--text-color-0:#000;--text-color-1:#262e40;--text-color-2:#475166;--text-color-3:#606980;--text-color-4:#7a8499;--text-color-5:#98a0b3;--text-color-6:#a7b0c4;--text-color-7:#12161f;--fill-1:#f5f6fa;--fill-2:#fff;--fill-3:#f5f6f9;--fill-mask:rgba(0,0,0,.3);--border-color-1:#e9ebf0;--border-color-2:#e5e5e5;--arrow-color:#525866}\n.",[1],"system-error.",[1],"data-v-6ea71953{align-content:center;align-items:center;background:var(--fill-2);box-sizing:border-box;display:flex;flex-direction:column;height:100%;padding:0 8vmin 9.067vmin}\n.",[1],"present-container.",[1],"data-v-6ea71953{align-content:center;align-items:center;display:flex;flex:1;flex-direction:column;justify-content:flex-end}\n.",[1],"present-container .",[1],"server-img.",[1],"data-v-6ea71953{display:block;height:19.333vmin;margin-bottom:5.333vmin;object-fit:contain;object-position:center;width:16.133vmin}\n.",[1],"present-container .",[1],"maintain-header-container.",[1],"data-v-6ea71953{color:var(--text-color-1);font-size:4.533vmin;margin-bottom:5.333vmin;position:relative;text-align:center;width:100%}\n.",[1],"present-container .",[1],"maintain-header-container.",[1],"data-v-6ea71953:after{border:.133vmin solid #b8becc;content:\x22 \x22;left:50%;position:absolute;top:50%;transform:translateY(-50%) scale(.5);width:24vmin}\n.",[1],"present-container .",[1],"maintain-header-container.",[1],"data-v-6ea71953:before{border:.133vmin solid #b8becc;content:\x22 \x22;position:absolute;right:50%;top:50%;transform:translateY(-50%) scale(.5);width:24vmin}\n.",[1],"present-container .",[1],"maintain-header-title.",[1],"data-v-6ea71953{background:var(--fill-2);padding:0 3.2vmin;position:relative;z-index:1}\n.",[1],"solution-container.",[1],"data-v-6ea71953{align-content:center;align-items:center;display:flex;flex:2;flex-direction:column;font-size:4vmin;line-height:6.133vmin;padding:0 8vmin 4vmin;width:100%}\n.",[1],"solution-container .",[1],"server-text.",[1],"data-v-6ea71953{margin-bottom:5.6vmin}\n.",[1],"solution-container .",[1],"server-text.",[1],"main.",[1],"data-v-6ea71953{color:var(--text-color-1);line-height:6.133vmin}\n.",[1],"solution-container .",[1],"server-text.",[1],"sub.",[1],"data-v-6ea71953{color:var(--text-color-4);font-size:3.467vmin;line-height:3.467vmin}\n.",[1],"solution-container .",[1],"btn.",[1],"data-v-6ea71953{background:var(--color-primary);color:#fff;padding:0 16vmin}\n.",[1],"bottom-info.",[1],"data-v-6ea71953{color:var(--text-color-6);font-size:2.933vmin;margin:.8vmin 0}\n.",[1],"container.",[1],"data-v-79084304{background-color:var(--fill-2);min-height:100%;width:100%}\n",],undefined,{path:"./components/brokerPlugin.wxss"});
}$gwx_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_13 || [];
function gz$gwx_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isDataFetched']])
Z([[7],[3,'isZhaoShang']])
Z([3,'__l'])
Z([3,'__e'])
Z(z[3])
Z(z[3])
Z(z[3])
Z([3,'embedded-stock'])
Z([3,'wx'])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^mounted']],[[4],[[5],[[4],[[5],[[5],[1,'$emit']],[[4],[[5],[1,'mounted']]]]]]]]]],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'handleClose']]]]]]]],[[4],[[5],[[5],[1,'^toggleBrokerSuc']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'toggleBrokerSuc']],[[4],[[5],[1,'$0']]]],[[4],[[5],[1,'BROKER_CODE.ZHAOSHANG']]]]]]]]]],[[4],[[5],[[5],[1,'^showToggleBrokerPopup']],[[4],[[5],[[4],[[5],[1,'showToggleBrokerPopup']]]]]]]]])
Z([[7],[3,'dqj']])
Z([1,true])
Z([[7],[3,'entrustType']])
Z([[7],[3,'market']])
Z([[7],[3,'name']])
Z([[7],[3,'scode']])
Z([[7],[3,'visible']])
Z([[7],[3,'hasMultiBroker']])
Z([3,'5c8d07d2-1'])
Z([[7],[3,'isHuaLin']])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[7])
Z(z[8])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^mounted']],[[4],[[5],[[4],[[5],[[5],[1,'$emit']],[[4],[[5],[1,'mounted']]]]]]]]]],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'handleClose']]]]]]]],[[4],[[5],[[5],[1,'^toggleBrokerSuc']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'toggleBrokerSuc']],[[4],[[5],[1,'$0']]]],[[4],[[5],[1,'BROKER_CODE.HUALIN']]]]]]]]]],[[4],[[5],[[5],[1,'^showToggleBrokerPopup']],[[4],[[5],[[4],[[5],[1,'showToggleBrokerPopup']]]]]]]]])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z([3,'5c8d07d2-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_13=true;
var x=['./components/embeddedTrade.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_13_1()
var e6D=_v()
_(r,e6D)
if(_oz(z,0,e,s,gg)){e6D.wxVkey=1
var b7D=_n('view')
var o8D=_v()
_(b7D,o8D)
if(_oz(z,1,e,s,gg)){o8D.wxVkey=1
var o0D=_mz(z,'zhao-shang',['bind:__l',2,'bind:close',1,'bind:mounted',2,'bind:showToggleBrokerPopup',3,'bind:toggleBrokerSuc',4,'class',5,'data-com-type',6,'data-event-opts',7,'df_dqj',8,'embedded',9,'embedded_entrust_type',10,'embedded_market',11,'embedded_name',12,'embedded_stock',13,'embedded_visible',14,'multiBroker',15,'vueId',16],[],e,s,gg)
_(o8D,o0D)
}
var x9D=_v()
_(b7D,x9D)
if(_oz(z,19,e,s,gg)){x9D.wxVkey=1
var fAE=_mz(z,'hua-lin',['bind:__l',20,'bind:close',1,'bind:mounted',2,'bind:showToggleBrokerPopup',3,'bind:toggleBrokerSuc',4,'class',5,'data-com-type',6,'data-event-opts',7,'df_dqj',8,'embedded',9,'embedded_entrust_type',10,'embedded_market',11,'embedded_name',12,'embedded_stock',13,'embedded_visible',14,'multiBroker',15,'vueId',16],[],e,s,gg)
_(x9D,fAE)
}
o8D.wxXCkey=1
o8D.wxXCkey=3
x9D.wxXCkey=1
x9D.wxXCkey=3
_(e6D,b7D)
}
e6D.wxXCkey=1
e6D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/embeddedTrade.wxml'] = [$gwx_XC_13, './components/embeddedTrade.wxml'];else __wxAppCode__['components/embeddedTrade.wxml'] = $gwx_XC_13( './components/embeddedTrade.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/embeddedTrade.wxss'] = setCssToHead([],undefined,{path:"./components/embeddedTrade.wxss"});
}$gwx_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_14 || [];
function gz$gwx_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hold-list-container _div data-v-7041c4c6'])
Z([3,'__e'])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z([3,'stock-scroll-list data-v-7041c4c6'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'refresherpulling']],[[4],[[5],[[4],[[5],[[5],[1,'mpStartPull']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'refresherrestore']],[[4],[[5],[[4],[[5],[[5],[1,'mpPullEnd']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'refresherrefresh']],[[4],[[5],[[4],[[5],[[5],[1,'onPullRefresh']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'mpHandleOriginScroll']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[[5],[1,'mpOnPullingUp']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'skin']],[1,'black']],[1,'white'],[1,'black']])
Z([[7],[3,'enabled']])
Z([3,'100'])
Z([[7],[3,'mpTriggered']])
Z([1,true])
Z([[7],[3,'mpScrollStyle']])
Z([[2,'==='],[[6],[[7],[3,'abtInfo']],[3,'UIVersion']],[1,'Online']])
Z([3,'sortable-captions _div data-v-7041c4c6'])
Z([3,'stock-title _div data-v-7041c4c6'])
Z([3,'股票'])
Z([3,'__l'])
Z(z[1])
Z([3,'data-v-7041c4c6 vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^sort']],[[4],[[5],[[4],[[5],[1,'onListSort']]]]]]]]])
Z([3,'caption'])
Z([[7],[3,'mpSortCaptions']])
Z([3,'39ac271c-1'])
Z(z[18])
Z(z[1])
Z([3,'data-v-7041c4c6'])
Z(z[21])
Z([3,'39ac271c-2'])
Z([3,'__i0__'])
Z([3,'stock'])
Z([[7],[3,'stockList']])
Z([3,'scode'])
Z([3,'_div data-v-7041c4c6'])
Z(z[1])
Z([3,'stock-item portfolio-stock-item _div data-v-7041c4c6'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'navigateStockDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'stockList']],[1,'scode']],[[6],[[7],[3,'stock']],[3,'scode']]]]]]]]]]]]]]]])
Z(z[18])
Z(z[1])
Z(z[27])
Z([[4],[[5],[[4],[[5],[[5],[1,'^switchMode']],[[4],[[5],[[4],[[5],[1,'onSwitchMode']]]]]]]]])
Z([[7],[3,'isCurrent']])
Z([[7],[3,'mpBeginIndexVisible']])
Z([[7],[3,'mpEndIndexVisible']])
Z([[7],[3,'skin']])
Z([[7],[3,'stock']])
Z([3,'rise_per'])
Z([[6],[[7],[3,'tab']],[3,'id']])
Z([[2,'+'],[1,'39ac271c-3-'],[[7],[3,'__i0__']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_14=true;
var x=['./components/holdStockList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_14_1()
var hCE=_n('view')
_rz(z,hCE,'class',0,e,s,gg)
var oDE=_mz(z,'scroll-view',['bindrefresherpulling',1,'bindrefresherrefresh',1,'bindrefresherrestore',2,'bindscroll',3,'bindscrolltolower',4,'class',5,'data-event-opts',6,'refresherDefaultStyle',7,'refresherEnabled',8,'refresherThreshold',9,'refresherTriggered',10,'scrollY',11,'style',12],[],e,s,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,14,e,s,gg)){cEE.wxVkey=1
var oFE=_n('view')
_rz(z,oFE,'class',15,e,s,gg)
var lGE=_n('view')
_rz(z,lGE,'class',16,e,s,gg)
var aHE=_oz(z,17,e,s,gg)
_(lGE,aHE)
_(oFE,lGE)
var tIE=_mz(z,'caption',['bind:__l',18,'bind:sort',1,'class',2,'data-event-opts',3,'data-ref',4,'sortCaptions',5,'vueId',6],[],e,s,gg)
_(oFE,tIE)
_(cEE,oFE)
}
else{cEE.wxVkey=2
var eJE=_mz(z,'caption-bar',['bind:__l',25,'bind:sort',1,'class',2,'data-event-opts',3,'vueId',4],[],e,s,gg)
_(cEE,eJE)
}
var bKE=_v()
_(oDE,bKE)
var oLE=function(oNE,xME,fOE,gg){
var hQE=_n('view')
_rz(z,hQE,'class',34,oNE,xME,gg)
var oRE=_mz(z,'view',['bindtap',35,'class',1,'data-event-opts',2],[],oNE,xME,gg)
var cSE=_mz(z,'stock-item-cell',['bind:__l',38,'bind:switchMode',1,'class',2,'data-event-opts',3,'isCurrent',4,'mpBeginIndexVisible',5,'mpEndIndexVisible',6,'skin',7,'stock',8,'switchableColumn',9,'tabId',10,'vueId',11],[],oNE,xME,gg)
_(oRE,cSE)
_(hQE,oRE)
_(fOE,hQE)
return fOE
}
bKE.wxXCkey=4
_2z(z,32,oLE,e,s,gg,bKE,'stock','__i0__','scode')
cEE.wxXCkey=1
cEE.wxXCkey=3
cEE.wxXCkey=3
_(hCE,oDE)
_(r,hCE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/holdStockList.wxml'] = [$gwx_XC_14, './components/holdStockList.wxml'];else __wxAppCode__['components/holdStockList.wxml'] = $gwx_XC_14( './components/holdStockList.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/holdStockList.wxss'] = setCssToHead([".",[1],"slide-header.",[1],"data-v-7041c4c6{background-color:var(--fill-2);border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin}\n.",[1],"slide-header .",[1],"tabbar-container.",[1],"data-v-7041c4c6{align-items:center;display:flex;padding-right:3.2vmin}\n.",[1],"slide-header .",[1],"options.",[1],"data-v-7041c4c6{background:linear-gradient(90deg,hsla(0,0%,100%,0),#fff 30%,#fff);height:9.6vmin;padding-left:.8vmin;position:relative;width:7.733vmin}\n.",[1],"slide-header .",[1],"options .",[1],"optionsbtn.",[1],"data-v-7041c4c6{background-image:url(https://st.gtimg.com/design/1660e23c3c48f9dc9a6eb7b00d3f0b86.png);background-position:100%;background-repeat:no-repeat;background-size:100%;height:4.267vmin;position:absolute;right:0;top:50%;transform:translateY(-50%);width:4.267vmin}\n@media (-webkit-min-device-pixel-ratio:2),(min-device-pixel-ratio:2){.",[1],"slide-header .",[1],"options .",[1],"optionsbtn.",[1],"data-v-7041c4c6{height:64px}\n}@media (-webkit-min-device-pixel-ratio:3),(min-device-pixel-ratio:3){.",[1],"slide-header .",[1],"options .",[1],"optionsbtn.",[1],"data-v-7041c4c6{height:60px}\n}.",[1],"slide-header .",[1],"options.",[1],"android .",[1],"optionsbtn.",[1],"data-v-7041c4c6{height:7.733vmin}\n.",[1],"slide-header .",[1],"options.",[1],"black.",[1],"data-v-7041c4c6{background:linear-gradient(90deg,rgba(18,22,31,0),#12161f 30%,#12161f)}\n.",[1],"slide-header .",[1],"options.",[1],"black .",[1],"optionsbtn.",[1],"data-v-7041c4c6{background-image:url(https://st.gtimg.com/design/2961ed915b27ab3144f8ff8f49faf277.png)}\n.",[1],"slide-header .",[1],"tabbar-mp.",[1],"data-v-7041c4c6{align-items:center;display:flex;flex-direction:row;flex-wrap:nowrap;white-space:nowrap}\n.",[1],"slide-header .",[1],"tabbar-nopadding.",[1],"data-v-7041c4c6{padding-bottom:0!important}\n.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-7041c4c6{flex:1;overflow:auto;padding-bottom:1.067vmin;position:relative}\n.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-7041c4c6 .",[1],"tabbar-scroll-wrapper{overflow:hidden;overflow-x:auto}\n.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-7041c4c6 .",[1],"tabbar-scroll-wrapper::-webkit-scrollbar{display:none}\n.",[1],"slide-header .",[1],"tabbar .",[1],"cont.",[1],"data-v-7041c4c6,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-7041c4c6 .",[1],"cont{flex:none;padding:0 2.667vmin}\n.",[1],"slide-header .",[1],"tabbar .",[1],"cont.",[1],"data-v-7041c4c6:first-child,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-7041c4c6 .",[1],"cont:first-child{padding-left:4vmin}\n.",[1],"slide-header .",[1],"tabbar .",[1],"tab.",[1],"data-v-7041c4c6,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-7041c4c6 .",[1],"tab{color:var(--color-midgray-1);flex:none;font-size:4vmin;min-width:5.333vmin;padding-bottom:2.8vmin;padding-top:2.8vmin;text-align:center}\n.",[1],"slide-header .",[1],"tabbar .",[1],"tab.",[1],"selected.",[1],"data-v-7041c4c6,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-7041c4c6 .",[1],"tab.",[1],"selected{color:var(--text-color-1);font-weight:500;position:relative}\n.",[1],"slide-header .",[1],"tabbar .",[1],"tab.",[1],"selected.",[1],"data-v-7041c4c6:after,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-7041c4c6 .",[1],"tab.",[1],"selected:after{background-color:var(--color-primary-1);border-radius:.533vmin;bottom:.8vmin;box-sizing:border-box;content:\x22\x22;height:.8vmin;left:50%;position:absolute;transform:translateX(-50%);width:3.2vmin}\n.",[1],"slide-header .",[1],"tabbar .",[1],"tab.",[1],"data-v-7041c4c6{display:inline-flex}\n.",[1],"slide-header .",[1],"adv-banner.",[1],"data-v-7041c4c6{background:var(--fill-1)}\n.",[1],"stock-code-wrapper.",[1],"data-v-7041c4c6{align-items:flex-start;display:flex}\n.",[1],"content-wrapper .",[1],"rcmd-cards.",[1],"data-v-7041c4c6{bottom:0;left:0;position:absolute;right:0}\n.",[1],"content-wrapper .",[1],"empty-tip.",[1],"data-v-7041c4c6{height:40vmin}\n.",[1],"content-wrapper .",[1],"empty-tip.",[1],"data-v-7041c4c6 .",[1],"text{color:#6c7eb3!important}\n.",[1],"hk-message.",[1],"data-v-7041c4c6{color:var(--text-color-5);font-size:2.933vmin;height:8.8vmin;line-height:8.8vmin;padding:0 4vmin}\n.",[1],"empty-page.",[1],"data-v-7041c4c6{border-bottom-left-radius:2.133vmin;border-bottom-right-radius:2.133vmin;padding:6.4vmin 0;text-align:center}\n.",[1],"empty-page.",[1],"wzq.",[1],"data-v-7041c4c6 .",[1],"text{color:#a7b0c4}\n.",[1],"empty-page.",[1],"data-v-7041c4c6 .",[1],"container{background-color:initial!important;flex:none;height:26.667vmin}\n.",[1],"empty-page.",[1],"data-v-7041c4c6 .",[1],"text{color:var(--color-midgray-2);font-size:3.733vmin;line-height:5.333vmin}\n.",[1],"empty-page .",[1],"add-stock-btn.",[1],"data-v-7041c4c6{background-color:var(--color-red);border-radius:1.067vmin;color:var(--color-white);display:inline-flex;font-size:3.2vmin;height:7.467vmin;line-height:7.467vmin;margin:5.333vmin auto 0;padding:0 2.133vmin}\n.",[1],"empty-page .",[1],"add-stock-btn .",[1],"icon-add-bold.",[1],"data-v-7041c4c6{background:url(https://st.gtimg.com/design/e784449d96c8862608ec39a32ad696be.png);background-size:100% 100%;height:3.2vmin;margin-right:.533vmin;position:relative;width:3.2vmin}\n.",[1],"empty-page .",[1],"hot-search.",[1],"data-v-7041c4c6{color:var(--color-midgray-2);font-size:3.733vmin}\n.",[1],"empty-page .",[1],"icon-tencent.",[1],"data-v-7041c4c6{bottom:4vmin;color:var(--border-heavy);font-size:3.467vmin;left:0;margin:0 auto;position:absolute;width:100%}\n.",[1],"empty-page .",[1],"ico-arrow.",[1],"data-v-7041c4c6{border-color:var(--color-lightgray-2);border-bottom-color:transparent;border-style:dashed dashed dashed solid;border-top-color:transparent;border-width:.667vmin 0 .667vmin .667vmin;font-size:0;line-height:0;margin-left:1.067vmin;position:relative;top:.267vmin}\n.",[1],"slide-header-placeholder.",[1],"data-v-7041c4c6{background-color:var(--fill-2);border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin;height:11.733vmin}\n.",[1],"slide-header.",[1],"hidden.",[1],"data-v-7041c4c6{visibility:hidden}\n.",[1],"stock-scroll-list.",[1],"data-v-7041c4c6{box-sizing:border-box}\n.",[1],"sortable-captions.",[1],"data-v-7041c4c6{align-items:center;background-color:var(--fill-2);display:flex;justify-content:space-between}\n.",[1],"sortable-captions .",[1],"stock-title.",[1],"data-v-7041c4c6{color:var(--text-color-4);font-size:3.2vmin;line-height:4.533vmin;padding-left:3.2vmin}\n",],undefined,{path:"./components/holdStockList.wxss"});
}$gwx_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_15 || [];
function gz$gwx_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z(z[1])
Z([[4],[[5],[[5],[1,'data-v-0ed62930']],[[7],[3,'componentEle']]]])
Z([3,'wx'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^firstRequestFinish']],[[4],[[5],[[4],[[5],[1,'handleFinish']]]]]]]],[[4],[[5],[[5],[1,'^pluginSetup']],[[4],[[5],[[4],[[5],[1,'handlePluginSetup']]]]]]]]])
Z([[7],[3,'isCurrentBroker']])
Z([3,'4cf54ced-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_15=true;
var x=['./components/hualin/asset.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_15_1()
var lUE=_mz(z,'plugin-asset',['bind:__l',0,'bind:firstRequestFinish',1,'bind:pluginSetup',1,'class',2,'data-com-type',3,'data-event-opts',4,'isCurrentBroker',5,'vueId',6],[],e,s,gg)
_(r,lUE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/hualin/asset.wxml'] = [$gwx_XC_15, './components/hualin/asset.wxml'];else __wxAppCode__['components/hualin/asset.wxml'] = $gwx_XC_15( './components/hualin/asset.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/hualin/asset.wxss'] = setCssToHead([],undefined,{path:"./components/hualin/asset.wxss"});
}$gwx_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_16 || [];
function gz$gwx_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div'])
Z([3,'__l'])
Z([3,'broker-hold-stock'])
Z([[7],[3,'containerHeight']])
Z([3,'wx'])
Z([3,'hold-stock-list'])
Z([[7],[3,'tabInfo']])
Z([[7],[3,'visible']])
Z([3,'41dbaed7-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_16=true;
var x=['./components/hualin/hold-stock.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_16_1()
var tWE=_n('view')
_rz(z,tWE,'class',0,e,s,gg)
var eXE=_mz(z,'hold-stock',['bind:__l',1,'class',1,'containerHeight',2,'data-com-type',3,'tabInfo',5,'visible',6,'vueId',7],['wx-choose-list',4],e,s,gg)
_(tWE,eXE)
_(r,tWE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/hualin/hold-stock.wxml'] = [$gwx_XC_16, './components/hualin/hold-stock.wxml'];else __wxAppCode__['components/hualin/hold-stock.wxml'] = $gwx_XC_16( './components/hualin/hold-stock.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/hualin/hold-stock.wxss'] = setCssToHead([],undefined,{path:"./components/hualin/hold-stock.wxss"});
}$gwx_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_17 || [];
function gz$gwx_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div'])
Z([[7],[3,'isAsset']])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'broker-index'])
Z([3,'wx'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^reportTime']],[[4],[[5],[[4],[[5],[1,'handleReportTime']]]]]]]]])
Z([3,'0ae7276a-1'])
Z([[7],[3,'isApplyRecover']])
Z(z[2])
Z(z[4])
Z(z[5])
Z([3,'0ae7276a-2'])
Z([[7],[3,'isApplyProgress']])
Z(z[2])
Z(z[4])
Z(z[5])
Z([3,'0ae7276a-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_17=true;
var x=['./components/hualin/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_17_1()
var oZE=_n('view')
_rz(z,oZE,'class',0,e,s,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,1,e,s,gg)){x1E.wxVkey=1
var o2E=_mz(z,'asset-index',['bind:__l',2,'bind:reportTime',1,'class',2,'data-com-type',3,'data-event-opts',4,'vueId',5],[],e,s,gg)
_(x1E,o2E)
}
else{x1E.wxVkey=2
var f3E=_v()
_(x1E,f3E)
if(_oz(z,8,e,s,gg)){f3E.wxVkey=1
var c4E=_mz(z,'apply-recover',['bind:__l',9,'class',1,'data-com-type',2,'vueId',3],[],e,s,gg)
_(f3E,c4E)
}
else{f3E.wxVkey=2
var h5E=_v()
_(f3E,h5E)
if(_oz(z,13,e,s,gg)){h5E.wxVkey=1
var o6E=_mz(z,'apply-progress',['bind:__l',14,'class',1,'data-com-type',2,'vueId',3],[],e,s,gg)
_(h5E,o6E)
}
h5E.wxXCkey=1
h5E.wxXCkey=3
}
f3E.wxXCkey=1
f3E.wxXCkey=3
f3E.wxXCkey=3
}
x1E.wxXCkey=1
x1E.wxXCkey=3
x1E.wxXCkey=3
_(r,oZE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/hualin/index.wxml'] = [$gwx_XC_17, './components/hualin/index.wxml'];else __wxAppCode__['components/hualin/index.wxml'] = $gwx_XC_17( './components/hualin/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/hualin/index.wxss'] = setCssToHead([],undefined,{path:"./components/hualin/index.wxss"});
}$gwx_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_18 || [];
function gz$gwx_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div'])
Z([3,'__l'])
Z([3,'plugin-password'])
Z([3,'wx'])
Z([3,'6fff84e4-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_18=true;
var x=['./components/hualin/password.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_18_1()
var o8E=_n('view')
_rz(z,o8E,'class',0,e,s,gg)
var l9E=_mz(z,'plugin-password',['bind:__l',1,'class',1,'data-com-type',2,'vueId',3],[],e,s,gg)
_(o8E,l9E)
_(r,o8E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/hualin/password.wxml'] = [$gwx_XC_18, './components/hualin/password.wxml'];else __wxAppCode__['components/hualin/password.wxml'] = $gwx_XC_18( './components/hualin/password.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/hualin/password.wxss'] = setCssToHead([],undefined,{path:"./components/hualin/password.wxss"});
}$gwx_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_19 || [];
function gz$gwx_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z([3,'wx'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[[5],[1,'$emit']],[[4],[[5],[1,'close']]]]]]]]]]])
Z([1,true])
Z([[7],[3,'entrust_type']])
Z([[7],[3,'market']])
Z([[7],[3,'scode']])
Z([[7],[3,'visible']])
Z([3,'3dd02ef9-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_19=true;
var x=['./components/hualin/trade.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_19_1()
var tAF=_mz(z,'trade-stock',['bind:__l',0,'bind:close',1,'data-com-type',1,'data-event-opts',2,'embedded',3,'embedded_entrust_type',4,'embedded_market',5,'embedded_stock',6,'embedded_visible',7,'vueId',8],[],e,s,gg)
_(r,tAF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/hualin/trade.wxml'] = [$gwx_XC_19, './components/hualin/trade.wxml'];else __wxAppCode__['components/hualin/trade.wxml'] = $gwx_XC_19( './components/hualin/trade.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/hualin/trade.wxss'] = setCssToHead([],undefined,{path:"./components/hualin/trade.wxss"});
}$gwx_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_20 || [];
function gz$gwx_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'top-bar-container _div data-v-238412c2'])
Z([3,'safe-area-padding-top _div data-v-238412c2'])
Z([[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'safeTop']],[1,'px']]],[1,';']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-238412c2']],[1,'big-title']],[[2,'&&'],[[2,'==='],[[7],[3,'hideTitle']],[1,true]],[1,'hidenbar']]],[[2,'&&'],[[2,'==='],[[7],[3,'hideTitle']],[1,false]],[1,'appearBar']]],[[2,'&&'],[[7],[3,'hideSearch']],[1,'hideBottom']]]])
Z([3,'title-content _div data-v-238412c2'])
Z([3,'logo-icon _img data-v-238412c2'])
Z([3,'https://st.gtimg.com/design/81be415b3a98e6c1350a5e247e4224c6.png'])
Z([3,'logo-text _span data-v-238412c2'])
Z([3,'腾讯微证券'])
Z([[2,'!'],[[7],[3,'hideSearch']]])
Z([3,'search-bar-container _div data-v-238412c2'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'hideTitle']],[1,true]],[[7],[3,'fixStyle']],[[7],[3,'coverStyle']]])
Z([3,'__e'])
Z([3,'search-bar _div data-v-238412c2'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'search-icon-new _img data-v-238412c2'])
Z([3,'https://st.gtimg.com/design/96ec55dbdac0cdd339acf96714cbcf5d.png'])
Z([3,'搜索股票'])
Z([3,'line _span data-v-238412c2'])
Z([3,'/'])
Z([3,'板块'])
Z(z[18])
Z(z[19])
Z([3,'资讯'])
Z(z[12])
Z([3,'profile-entry _div data-v-238412c2'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'__l'])
Z([3,'profile-redpoint data-v-238412c2'])
Z([[6],[[7],[3,'premoteMixin']],[3,'RedPoint']])
Z([3,'prorfile-icon-message-redpoint'])
Z([3,'d61147ac-1'])
Z([3,'profile-img _img data-v-238412c2'])
Z([3,'https://st.gtimg.com/design/34a7180e57d0b468c46316065472bc01.png'])
Z([[7],[3,'showAddXcx']])
Z([3,'add-my-xcx _div data-v-238412c2'])
Z([[2,'+'],[[2,'+'],[1,'top:'],[[2,'+'],[[7],[3,'safeTop']],[1,'px']]],[1,';']])
Z([3,'delivery-guide-pulldown-access data-v-238412c2'])
Z(z[36])
Z([[2,'&&'],[[7],[3,'premoteMixin']],[[6],[[7],[3,'premoteMixin']],[3,'GuidePullDownAccess']]])
Z(z[27])
Z([3,'data-v-238412c2'])
Z([[6],[[7],[3,'premoteMixin']],[3,'GuidePullDownAccess']])
Z([3,'d61147ac-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_20=true;
var x=['./components/topbar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_20_1()
var bCF=_n('view')
_rz(z,bCF,'class',0,e,s,gg)
var oFF=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
_(bCF,oFF)
var fGF=_n('view')
_rz(z,fGF,'class',3,e,s,gg)
var cHF=_n('view')
_rz(z,cHF,'class',4,e,s,gg)
var hIF=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(cHF,hIF)
var oJF=_n('label')
_rz(z,oJF,'class',7,e,s,gg)
var cKF=_oz(z,8,e,s,gg)
_(oJF,cKF)
_(cHF,oJF)
_(fGF,cHF)
_(bCF,fGF)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,9,e,s,gg)){oDF.wxVkey=1
var oLF=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var lMF=_mz(z,'view',['catchtap',12,'class',1,'data-event-opts',2],[],e,s,gg)
var aNF=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(lMF,aNF)
var tOF=_oz(z,17,e,s,gg)
_(lMF,tOF)
var ePF=_n('label')
_rz(z,ePF,'class',18,e,s,gg)
var bQF=_oz(z,19,e,s,gg)
_(ePF,bQF)
_(lMF,ePF)
var oRF=_oz(z,20,e,s,gg)
_(lMF,oRF)
var xSF=_n('label')
_rz(z,xSF,'class',21,e,s,gg)
var oTF=_oz(z,22,e,s,gg)
_(xSF,oTF)
_(lMF,xSF)
var fUF=_oz(z,23,e,s,gg)
_(lMF,fUF)
_(oLF,lMF)
var cVF=_mz(z,'view',['catchtap',24,'class',1,'data-event-opts',2],[],e,s,gg)
var hWF=_mz(z,'qianji-red-point-placeholder',['bind:__l',27,'class',1,'minaredpoint',2,'name',3,'vueId',4],[],e,s,gg)
_(cVF,hWF)
var oXF=_mz(z,'image',['alt',-1,'class',32,'src',1],[],e,s,gg)
_(cVF,oXF)
_(oLF,cVF)
_(oDF,oLF)
}
var xEF=_v()
_(bCF,xEF)
if(_oz(z,34,e,s,gg)){xEF.wxVkey=1
var cYF=_mz(z,'view',['class',35,'style',1],[],e,s,gg)
_(xEF,cYF)
}
var oZF=_mz(z,'view',['class',37,'style',1],[],e,s,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,39,e,s,gg)){l1F.wxVkey=1
var a2F=_mz(z,'guide-pull-down-access',['bind:__l',40,'class',1,'premote',2,'vueId',3],[],e,s,gg)
_(l1F,a2F)
}
l1F.wxXCkey=1
l1F.wxXCkey=3
_(bCF,oZF)
oDF.wxXCkey=1
oDF.wxXCkey=3
xEF.wxXCkey=1
_(r,bCF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/topbar/index.wxml'] = [$gwx_XC_20, './components/topbar/index.wxml'];else __wxAppCode__['components/topbar/index.wxml'] = $gwx_XC_20( './components/topbar/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/topbar/index.wxss'] = setCssToHead([".",[1],"top-bar-container.",[1],"data-v-238412c2{background:var(--fill-2);box-sizing:border-box;width:100%}\n.",[1],"top-bar-container .",[1],"big-title.",[1],"data-v-238412c2,.",[1],"top-bar-container .",[1],"safe-area-padding-top.",[1],"data-v-238412c2{background:var(--fill-2);box-sizing:border-box;padding:0 3.2vmin;width:100%}\n.",[1],"top-bar-container .",[1],"big-title.",[1],"data-v-238412c2{align-items:flex-start;display:flex;height:11.733vmin;justify-content:flex-start;overflow:hidden}\n.",[1],"top-bar-container .",[1],"big-title .",[1],"title-content.",[1],"data-v-238412c2{align-items:center;display:flex;height:7.467vmin;width:100%}\n.",[1],"top-bar-container .",[1],"big-title .",[1],"logo-icon.",[1],"data-v-238412c2{height:7.467vmin;margin-right:2.133vmin;width:7.467vmin}\n.",[1],"top-bar-container .",[1],"big-title .",[1],"logo-text.",[1],"data-v-238412c2{color:var(--color-heavygray);font-size:5.333vmin;font-weight:500;letter-spacing:0;line-height:7.467vmin}\n.",[1],"top-bar-container .",[1],"big-title.",[1],"appearBar.",[1],"data-v-238412c2{animation:appeAni-data-v-238412c2 .15s ease-in;height:11.733vmin;transform:translateZ(0);transition:height .15s;transition-timing-function:linear}\n@keyframes appeAni-data-v-238412c2{0%{opacity:0;transform:translateY(-24px)}\n100%{opacity:1;transform:translateY(0)}\n}.",[1],"top-bar-container .",[1],"big-title.",[1],"hidenbar.",[1],"data-v-238412c2{animation:hideAni-data-v-238412c2 .15s ease-out;height:0;transform:translateZ(0);transition:height .15s;transition-timing-function:linear}\n@keyframes hideAni-data-v-238412c2{0%{opacity:1;transform:translateY(0)}\n100%{opacity:0;transform:translateY(-24px)}\n}.",[1],"top-bar-container .",[1],"big-title.",[1],"hideBottom.",[1],"data-v-238412c2{padding-bottom:1.6vmin}\n.",[1],"top-bar-container .",[1],"search-bar-container.",[1],"data-v-238412c2{align-items:center;background-image:linear-gradient(180deg,#fff,hsla(0,0%,100%,.6));box-sizing:border-box;display:flex;padding:0 3.2vmin 1.6vmin;transform:translateZ(0);transition:width .15s;transition-timing-function:linear;width:100%}\n.",[1],"top-bar-container .",[1],"search-bar-container .",[1],"search-bar.",[1],"data-v-238412c2{align-items:center;background:var(--fill-1);border-radius:1.067vmin;color:var(--color-lightgray-1);display:flex;flex:1;font-size:3.733vmin;height:8vmin;justify-content:flex-start;padding-left:2.667vmin;transform:translateZ(0)}\n.",[1],"top-bar-container .",[1],"search-bar-container .",[1],"search-bar .",[1],"line.",[1],"data-v-238412c2{margin-bottom:.533vmin}\n.",[1],"top-bar-container .",[1],"search-bar-container .",[1],"search-bar .",[1],"search-icon-new.",[1],"data-v-238412c2{height:3.467vmin;margin-right:2.133vmin;width:3.467vmin}\n.",[1],"top-bar-container .",[1],"search-bar-container .",[1],"profile-entry.",[1],"data-v-238412c2{margin-left:3.2vmin}\n.",[1],"top-bar-container .",[1],"search-bar-container .",[1],"profile-entry .",[1],"profile-redpoint.",[1],"data-v-238412c2{height:5.867vmin;position:absolute;right:3.467vmin;top:1.867vmin;width:5.867vmin}\n.",[1],"top-bar-container .",[1],"search-bar-container .",[1],"profile-entry .",[1],"profile-redpoint.",[1],"data-v-238412c2 .",[1],"mina-rednum{left:3.6vmin}\n.",[1],"top-bar-container .",[1],"search-bar-container .",[1],"profile-entry .",[1],"profile-redpoint.",[1],"data-v-238412c2 .",[1],"single-num{left:3.867vmin}\n.",[1],"top-bar-container .",[1],"search-bar-container .",[1],"profile-entry .",[1],"profile-redpoint.",[1],"data-v-238412c2 .",[1],"long-num{left:2.8vmin}\n.",[1],"top-bar-container .",[1],"search-bar-container .",[1],"profile-entry .",[1],"profile-img.",[1],"data-v-238412c2{display:block;height:5.867vmin;width:5.867vmin}\n.",[1],"top-bar-container .",[1],"add-my-xcx.",[1],"data-v-238412c2,.",[1],"top-bar-container .",[1],"delivery-guide-pulldown-access.",[1],"data-v-238412c2{height:8.533vmin;position:absolute;right:13.333vmin;width:10.667vmin}\n",],undefined,{path:"./components/topbar/index.wxss"});
}$gwx_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_21 || [];
function gz$gwx_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'src']],[[7],[3,'url']]])
Z([3,'__e'])
Z(z[1])
Z(z[1])
Z([3,'data-v-b60006bc'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'error']],[[4],[[5],[[4],[[5],[[5],[1,'handleError']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'message']],[[4],[[5],[[4],[[5],[[5],[1,'handleMessage']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'load']],[[4],[[5],[[4],[[5],[[5],[1,'handleLoad']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'webview'])
Z([[7],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_21=true;
var x=['./components/webView.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_21_1()
var e4F=_v()
_(r,e4F)
if(_oz(z,0,e,s,gg)){e4F.wxVkey=1
var b5F=_mz(z,'web-view',['binderror',1,'bindload',1,'bindmessage',2,'class',3,'data-event-opts',4,'data-webview',5,'src',6],[],e,s,gg)
_(e4F,b5F)
}
e4F.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/webView.wxml'] = [$gwx_XC_21, './components/webView.wxml'];else __wxAppCode__['components/webView.wxml'] = $gwx_XC_21( './components/webView.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/webView.wxss'] = setCssToHead([],undefined,{path:"./components/webView.wxss"});
}$gwx_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_22 || [];
function gz$gwx_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z(z[1])
Z(z[1])
Z([[4],[[5],[[5],[1,'data-v-00b43c1a']],[[7],[3,'componentEle']]]])
Z([3,'wx'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^firstRequestFinish']],[[4],[[5],[[4],[[5],[1,'handleFinish']]]]]]]],[[4],[[5],[[5],[1,'^pluginSetup']],[[4],[[5],[[4],[[5],[1,'handlePluginSetup']]]]]]]],[[4],[[5],[[5],[1,'^btnClick']],[[4],[[5],[[4],[[5],[1,'handleBtnClick']]]]]]]]])
Z([[7],[3,'isCurrentBroker']])
Z([3,'5ce0abe7-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_22=true;
var x=['./components/zhaoshang/asset.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_22_1()
var x7F=_mz(z,'plugin-asset',['bind:__l',0,'bind:btnClick',1,'bind:firstRequestFinish',1,'bind:pluginSetup',2,'class',3,'data-com-type',4,'data-event-opts',5,'isCurrentBroker',6,'vueId',7],[],e,s,gg)
_(r,x7F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/zhaoshang/asset.wxml'] = [$gwx_XC_22, './components/zhaoshang/asset.wxml'];else __wxAppCode__['components/zhaoshang/asset.wxml'] = $gwx_XC_22( './components/zhaoshang/asset.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/zhaoshang/asset.wxss'] = setCssToHead([],undefined,{path:"./components/zhaoshang/asset.wxss"});
}$gwx_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_23 || [];
function gz$gwx_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div'])
Z([[7],[3,'isAsset']])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'broker-index'])
Z([3,'wx'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^reportTime']],[[4],[[5],[[4],[[5],[1,'handleReportTime']]]]]]]]])
Z([3,'0a77cb45-1'])
Z([[7],[3,'isApplyRecover']])
Z(z[2])
Z(z[4])
Z(z[5])
Z([3,'0a77cb45-2'])
Z([[7],[3,'isApplyProgress']])
Z(z[2])
Z(z[4])
Z(z[5])
Z([3,'0a77cb45-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_23=true;
var x=['./components/zhaoshang/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_23_1()
var f9F=_n('view')
_rz(z,f9F,'class',0,e,s,gg)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,1,e,s,gg)){c0F.wxVkey=1
var hAG=_mz(z,'asset-index',['bind:__l',2,'bind:reportTime',1,'class',2,'data-com-type',3,'data-event-opts',4,'vueId',5],[],e,s,gg)
_(c0F,hAG)
}
else{c0F.wxVkey=2
var oBG=_v()
_(c0F,oBG)
if(_oz(z,8,e,s,gg)){oBG.wxVkey=1
var cCG=_mz(z,'apply-recover',['bind:__l',9,'class',1,'data-com-type',2,'vueId',3],[],e,s,gg)
_(oBG,cCG)
}
else{oBG.wxVkey=2
var oDG=_v()
_(oBG,oDG)
if(_oz(z,13,e,s,gg)){oDG.wxVkey=1
var lEG=_mz(z,'apply-progress',['bind:__l',14,'class',1,'data-com-type',2,'vueId',3],[],e,s,gg)
_(oDG,lEG)
}
oDG.wxXCkey=1
oDG.wxXCkey=3
}
oBG.wxXCkey=1
oBG.wxXCkey=3
oBG.wxXCkey=3
}
c0F.wxXCkey=1
c0F.wxXCkey=3
c0F.wxXCkey=3
_(r,f9F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/zhaoshang/index.wxml'] = [$gwx_XC_23, './components/zhaoshang/index.wxml'];else __wxAppCode__['components/zhaoshang/index.wxml'] = $gwx_XC_23( './components/zhaoshang/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/zhaoshang/index.wxss'] = setCssToHead([],undefined,{path:"./components/zhaoshang/index.wxss"});
}$gwx_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_24 || [];
function gz$gwx_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div'])
Z([3,'__l'])
Z([3,'plugin-password'])
Z([3,'wx'])
Z([3,'013de8ac-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_24=true;
var x=['./components/zhaoshang/password.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_24_1()
var tGG=_n('view')
_rz(z,tGG,'class',0,e,s,gg)
var eHG=_mz(z,'plugin-password',['bind:__l',1,'class',1,'data-com-type',2,'vueId',3],[],e,s,gg)
_(tGG,eHG)
_(r,tGG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/zhaoshang/password.wxml'] = [$gwx_XC_24, './components/zhaoshang/password.wxml'];else __wxAppCode__['components/zhaoshang/password.wxml'] = $gwx_XC_24( './components/zhaoshang/password.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/zhaoshang/password.wxss'] = setCssToHead([],undefined,{path:"./components/zhaoshang/password.wxss"});
}$gwx_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_25 || [];
function gz$gwx_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z([3,'wx'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[[5],[1,'$emit']],[[4],[[5],[1,'close']]]]]]]]]]])
Z([1,true])
Z([[7],[3,'entrust_type']])
Z([[7],[3,'market']])
Z([[7],[3,'scode']])
Z([[7],[3,'visible']])
Z([3,'4dbb8df3-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_25=true;
var x=['./components/zhaoshang/trade.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_25_1()
var oJG=_mz(z,'trade-stock',['bind:__l',0,'bind:close',1,'data-com-type',1,'data-event-opts',2,'embedded',3,'embedded_entrust_type',4,'embedded_market',5,'embedded_stock',6,'embedded_visible',7,'vueId',8],[],e,s,gg)
_(r,oJG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/zhaoshang/trade.wxml'] = [$gwx_XC_25, './components/zhaoshang/trade.wxml'];else __wxAppCode__['components/zhaoshang/trade.wxml'] = $gwx_XC_25( './components/zhaoshang/trade.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/zhaoshang/trade.wxss'] = setCssToHead([],undefined,{path:"./components/zhaoshang/trade.wxss"});
}$gwx_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_26 || [];
function gz$gwx_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'type']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'st-status']],[1,'flex-center']],[1,'_div']],[1,'data-v-11877487']],[[2,'?:'],[[7],[3,'isSimpleMode']],[1,'simple'],[1,'']]]])
Z([[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'COMMON_PAGE_STATUS']],[3,'LOADING']]])
Z([3,'st-status__loading flex-center _div data-v-11877487'])
Z([3,'st-status__dot st-status__dot-1 _div data-v-11877487'])
Z([3,'st-status__dot st-status__dot-2 _div data-v-11877487'])
Z([3,'st-status__dot st-status__dot-3 _div data-v-11877487'])
Z([[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'COMMON_PAGE_STATUS']],[3,'ERROR']]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-11877487']],[1,'st-status__error']],[1,'flex-center']],[[2,'?:'],[[2,'==='],[[7],[3,'position']],[[6],[[7],[3,'COMMON_CONTENT_POSITION']],[3,'TOP']]],[1,'st-status__error-top'],[1,'']]]])
Z([[7],[3,'showErrorImg']])
Z([3,'st-status__error-img _img data-v-11877487'])
Z([[7],[3,'imgSrc']])
Z([[7],[3,'showErrorTips']])
Z([3,'st-status__error-tips _div data-v-11877487'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'||'],[[7],[3,'errorTips']],[[7],[3,'defaultErrorTips']]]],[1,'']]])
Z([[7],[3,'showBtn']])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'st-status__error-action-btn']],[1,'flex-center']],[1,'_div']],[1,'data-v-11877487']],[[2,'?:'],[[7],[3,'isSimpleMode']],[1,'simple'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'fBtnText']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_26=true;
var x=['./node-modules/@tencent/st-status/h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_26_1()
var oLG=_v()
_(r,oLG)
if(_oz(z,0,e,s,gg)){oLG.wxVkey=1
var fMG=_n('view')
_rz(z,fMG,'class',1,e,s,gg)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,2,e,s,gg)){cNG.wxVkey=1
var oPG=_n('view')
_rz(z,oPG,'class',3,e,s,gg)
var cQG=_n('view')
_rz(z,cQG,'class',4,e,s,gg)
_(oPG,cQG)
var oRG=_n('view')
_rz(z,oRG,'class',5,e,s,gg)
_(oPG,oRG)
var lSG=_n('view')
_rz(z,lSG,'class',6,e,s,gg)
_(oPG,lSG)
_(cNG,oPG)
}
var hOG=_v()
_(fMG,hOG)
if(_oz(z,7,e,s,gg)){hOG.wxVkey=1
var aTG=_n('view')
_rz(z,aTG,'class',8,e,s,gg)
var tUG=_v()
_(aTG,tUG)
if(_oz(z,9,e,s,gg)){tUG.wxVkey=1
var oXG=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(tUG,oXG)
}
var eVG=_v()
_(aTG,eVG)
if(_oz(z,12,e,s,gg)){eVG.wxVkey=1
var xYG=_n('view')
_rz(z,xYG,'class',13,e,s,gg)
var oZG=_oz(z,14,e,s,gg)
_(xYG,oZG)
_(eVG,xYG)
}
var bWG=_v()
_(aTG,bWG)
if(_oz(z,15,e,s,gg)){bWG.wxVkey=1
var f1G=_mz(z,'view',['catchtap',16,'class',1,'data-event-opts',2],[],e,s,gg)
var c2G=_oz(z,19,e,s,gg)
_(f1G,c2G)
_(bWG,f1G)
}
tUG.wxXCkey=1
eVG.wxXCkey=1
bWG.wxXCkey=1
_(hOG,aTG)
}
cNG.wxXCkey=1
hOG.wxXCkey=1
_(oLG,fMG)
}
oLG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['node-modules/@tencent/st-status/h5/index.wxml'] = [$gwx_XC_26, './node-modules/@tencent/st-status/h5/index.wxml'];else __wxAppCode__['node-modules/@tencent/st-status/h5/index.wxml'] = $gwx_XC_26( './node-modules/@tencent/st-status/h5/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['node-modules/@tencent/st-status/h5/index.wxss'] = setCssToHead([".",[1],"st-status.",[1],"data-v-11877487{height:100%;width:100%}\n.",[1],"st-status .",[1],"flex-center.",[1],"data-v-11877487{align-items:center;display:flex;justify-content:center}\n.",[1],"st-status .",[1],"st-status__error.",[1],"data-v-11877487{background:var(--fill-1);flex-direction:column;height:100%;width:100%}\n.",[1],"st-status .",[1],"st-status__error-top.",[1],"data-v-11877487{align-items:center;display:flex;height:auto;position:absolute;top:28%}\n.",[1],"st-status .",[1],"st-status__error-img.",[1],"data-v-11877487{height:16vmin;margin-bottom:3.2vmin;width:13.333vmin}\n.",[1],"st-status .",[1],"st-status__error-tips.",[1],"data-v-11877487{color:var(--color-lightgray-2);font-size:3.733vmin;line-height:3.733vmin;margin:0 auto 5.333vmin;max-width:80%;text-align:center;word-break:break-all}\n.",[1],"st-status .",[1],"st-status__error-action-btn.",[1],"data-v-11877487{border:.267vmin solid var(--color-primary);border-radius:1.067vmin;box-sizing:border-box;color:var(--color-primary);font-size:3.2vmin;font-weight:600;margin:0 auto;max-width:50%;padding:1.467vmin 2.133vmin;text-align:center}\n.",[1],"st-status .",[1],"st-status__error-action-btn.",[1],"simple.",[1],"data-v-11877487{border:.267vmin solid var(--color-red);color:var(--color-red)}\n.",[1],"st-status .",[1],"st-status__loading.",[1],"data-v-11877487{height:100%;width:100%}\n.",[1],"st-status .",[1],"st-status__loading .",[1],"st-status__dot.",[1],"data-v-11877487{background:rgba(84,86,89,.5);border-radius:50%;height:1.867vmin;margin-right:1.6vmin;width:1.867vmin}\n.",[1],"st-status .",[1],"st-status__loading .",[1],"st-status__dot-1.",[1],"data-v-11877487{animation:dot1-bg-transition-data-v-11877487 1s linear 1s infinite}\n.",[1],"st-status .",[1],"st-status__loading .",[1],"st-status__dot-2.",[1],"data-v-11877487{animation:dot2-bg-transition-data-v-11877487 1s linear 1s infinite}\n.",[1],"st-status .",[1],"st-status__loading .",[1],"st-status__dot-3.",[1],"data-v-11877487{animation:dot3-bg-transition-data-v-11877487 1s linear 1s infinite;margin-right:0}\n@keyframes dot1-bg-transition-data-v-11877487{0%{background:rgba(84,86,89,.5)}\n25%{background:#545659}\n50%{background:rgba(84,86,89,.5)}\n75%{background:rgba(84,86,89,.5)}\n100%{background:rgba(84,86,89,.5)}\n}@keyframes dot2-bg-transition-data-v-11877487{0%{background:rgba(84,86,89,.5)}\n25%{background:rgba(84,86,89,.5)}\n50%{background:#545659}\n75%{background:rgba(84,86,89,.5)}\n100%{background:rgba(84,86,89,.5)}\n}@keyframes dot3-bg-transition-data-v-11877487{0%{background:rgba(84,86,89,.5)}\n25%{background:rgba(84,86,89,.5)}\n50%{background:rgba(84,86,89,.5)}\n75%{background:#545659}\n100%{background:rgba(84,86,89,.5)}\n}",],undefined,{path:"./node-modules/@tencent/st-status/h5/index.wxss"});
}$gwx_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_27 || [];
function gz$gwx_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'type']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'st-status']],[1,'^st-status']],[1,'flex-center']],[1,'_div']],[1,'data-v-02003d85']],[[2,'?:'],[[7],[3,'isSimpleMode']],[1,'simple'],[1,'']]]])
Z([[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'COMMON_PAGE_STATUS']],[3,'LOADING']]])
Z([3,'st-status__loading ^st-status__loading flex-center _div data-v-02003d85'])
Z([3,'st-status__dot st-status__dot-1 ^st-status__dot ^st-status__dot-1 _div data-v-02003d85'])
Z([3,'st-status__dot st-status__dot-2 ^st-status__dot ^st-status__dot-2 _div data-v-02003d85'])
Z([3,'st-status__dot st-status__dot-3 ^st-status__dot ^st-status__dot-3 _div data-v-02003d85'])
Z([[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'COMMON_PAGE_STATUS']],[3,'ERROR']]])
Z([3,'st-status__error ^st-status__error flex-center _div data-v-02003d85'])
Z([[7],[3,'showErrorImg']])
Z([3,'st-status__error-img ^st-status__error-img _img data-v-02003d85'])
Z([[7],[3,'imgSrc']])
Z([[7],[3,'showErrorTips']])
Z([3,'st-status__error-tips ^st-status__error-tips _div data-v-02003d85'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'||'],[[7],[3,'errorTips']],[[7],[3,'defaultErrorTips']]]],[1,'']]])
Z([[7],[3,'showBtn']])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'st-status__error-action-btn']],[1,'^st-status__error-action-btn']],[1,'flex-center']],[1,'_div']],[1,'data-v-02003d85']],[[2,'?:'],[[7],[3,'isSimpleMode']],[1,'simple'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'fBtnText']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_27=true;
var x=['./node-modules/@tencent/st-status/mp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_27_1()
var o4G=_v()
_(r,o4G)
if(_oz(z,0,e,s,gg)){o4G.wxVkey=1
var c5G=_n('view')
_rz(z,c5G,'class',1,e,s,gg)
var o6G=_v()
_(c5G,o6G)
if(_oz(z,2,e,s,gg)){o6G.wxVkey=1
var a8G=_n('view')
_rz(z,a8G,'class',3,e,s,gg)
var t9G=_n('view')
_rz(z,t9G,'class',4,e,s,gg)
_(a8G,t9G)
var e0G=_n('view')
_rz(z,e0G,'class',5,e,s,gg)
_(a8G,e0G)
var bAH=_n('view')
_rz(z,bAH,'class',6,e,s,gg)
_(a8G,bAH)
_(o6G,a8G)
}
var l7G=_v()
_(c5G,l7G)
if(_oz(z,7,e,s,gg)){l7G.wxVkey=1
var oBH=_n('view')
_rz(z,oBH,'class',8,e,s,gg)
var xCH=_v()
_(oBH,xCH)
if(_oz(z,9,e,s,gg)){xCH.wxVkey=1
var cFH=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(xCH,cFH)
}
var oDH=_v()
_(oBH,oDH)
if(_oz(z,12,e,s,gg)){oDH.wxVkey=1
var hGH=_n('view')
_rz(z,hGH,'class',13,e,s,gg)
var oHH=_oz(z,14,e,s,gg)
_(hGH,oHH)
_(oDH,hGH)
}
var fEH=_v()
_(oBH,fEH)
if(_oz(z,15,e,s,gg)){fEH.wxVkey=1
var cIH=_mz(z,'view',['catchtap',16,'class',1,'data-event-opts',2],[],e,s,gg)
var oJH=_oz(z,19,e,s,gg)
_(cIH,oJH)
_(fEH,cIH)
}
xCH.wxXCkey=1
oDH.wxXCkey=1
fEH.wxXCkey=1
_(l7G,oBH)
}
o6G.wxXCkey=1
l7G.wxXCkey=1
_(o4G,c5G)
}
o4G.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['node-modules/@tencent/st-status/mp/index.wxml'] = [$gwx_XC_27, './node-modules/@tencent/st-status/mp/index.wxml'];else __wxAppCode__['node-modules/@tencent/st-status/mp/index.wxml'] = $gwx_XC_27( './node-modules/@tencent/st-status/mp/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['node-modules/@tencent/st-status/mp/index.wxss'] = setCssToHead([".",[1],"st-status.",[1],"data-v-02003d85{height:100%;width:100%}\n.",[1],"st-status .",[1],"flex-center.",[1],"data-v-02003d85{align-items:center;display:flex;justify-content:center}\n.",[1],"st-status .",[1],"st-status__error.",[1],"data-v-02003d85{background:var(--fill-1);flex-direction:column;height:100%;width:100%}\n.",[1],"st-status .",[1],"st-status__error-img.",[1],"data-v-02003d85{height:16vmin;margin-bottom:3.2vmin;width:13.333vmin}\n.",[1],"st-status .",[1],"st-status__error-tips.",[1],"data-v-02003d85{color:var(--color-lightgray-2);font-size:3.733vmin;line-height:3.733vmin;margin:0 auto 5.333vmin;max-width:80%;text-align:center;word-break:break-all}\n.",[1],"st-status .",[1],"st-status__error-action-btn.",[1],"data-v-02003d85{border:.267vmin solid var(--color-primary);border-radius:1.067vmin;box-sizing:border-box;color:var(--color-primary);font-size:3.2vmin;font-weight:600;margin:0 auto;max-width:50%;padding:1.467vmin 2.133vmin;text-align:center}\n.",[1],"st-status .",[1],"st-status__error-action-btn.",[1],"simple.",[1],"data-v-02003d85{border:.267vmin solid var(--color-red);color:var(--color-red)}\n.",[1],"st-status .",[1],"st-status__loading.",[1],"data-v-02003d85{height:100%;width:100%}\n.",[1],"st-status .",[1],"st-status__loading .",[1],"st-status__dot.",[1],"data-v-02003d85{background:rgba(84,86,89,.5);border-radius:50%;height:1.867vmin;margin-right:1.6vmin;width:1.867vmin}\n.",[1],"st-status .",[1],"st-status__loading .",[1],"st-status__dot-1.",[1],"data-v-02003d85{animation:dot1-bg-transition-data-v-02003d85 1s linear 1s infinite}\n.",[1],"st-status .",[1],"st-status__loading .",[1],"st-status__dot-2.",[1],"data-v-02003d85{animation:dot2-bg-transition-data-v-02003d85 1s linear 1s infinite}\n.",[1],"st-status .",[1],"st-status__loading .",[1],"st-status__dot-3.",[1],"data-v-02003d85{animation:dot3-bg-transition-data-v-02003d85 1s linear 1s infinite;margin-right:0}\n@keyframes dot1-bg-transition-data-v-02003d85{0%{background:rgba(84,86,89,.5)}\n25%{background:#545659}\n50%{background:rgba(84,86,89,.5)}\n75%{background:rgba(84,86,89,.5)}\n100%{background:rgba(84,86,89,.5)}\n}@keyframes dot2-bg-transition-data-v-02003d85{0%{background:rgba(84,86,89,.5)}\n25%{background:rgba(84,86,89,.5)}\n50%{background:#545659}\n75%{background:rgba(84,86,89,.5)}\n100%{background:rgba(84,86,89,.5)}\n}@keyframes dot3-bg-transition-data-v-02003d85{0%{background:rgba(84,86,89,.5)}\n25%{background:rgba(84,86,89,.5)}\n50%{background:rgba(84,86,89,.5)}\n75%{background:#545659}\n100%{background:rgba(84,86,89,.5)}\n}",],undefined,{path:"./node-modules/@tencent/st-status/mp/index.wxss"});
}$gwx_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_28 || [];
function gz$gwx_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z(z[0])
Z(z[0])
Z([3,'cont _div data-v-cc29bf2c'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'touchstart']],[[4],[[5],[[4],[[5],[[5],[1,'onTouchStart']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'onTouchMove']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchend']],[[4],[[5],[[4],[[5],[[5],[1,'onTouchEnd']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'&&'],[[7],[3,'isMobile']],[[2,'!'],[[7],[3,'isPc']]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'tab']],[1,'_div']],[1,'data-v-cc29bf2c']],[[2,'?:'],[[7],[3,'selected']],[1,'selected'],[1,'']]]])
Z([[7],[3,'isNotify']])
Z([3,'notify _div data-v-cc29bf2c'])
Z(z[0])
Z(z[6])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'onClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_28=true;
var x=['./node-modules/@tencent/stock-hq-core/components/Tab/Tab.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_28_1()
var aLH=_mz(z,'view',['bindtouchend',0,'bindtouchmove',1,'bindtouchstart',1,'class',2,'data-event-opts',3],[],e,s,gg)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,5,e,s,gg)){tMH.wxVkey=1
var eNH=_n('view')
_rz(z,eNH,'class',6,e,s,gg)
var bOH=_v()
_(eNH,bOH)
if(_oz(z,7,e,s,gg)){bOH.wxVkey=1
var oPH=_n('view')
_rz(z,oPH,'class',8,e,s,gg)
_(bOH,oPH)
}
var xQH=_n('slot')
_(eNH,xQH)
bOH.wxXCkey=1
_(tMH,eNH)
}
else{tMH.wxVkey=2
var oRH=_mz(z,'view',['bindtap',9,'class',1,'data-event-opts',2],[],e,s,gg)
var fSH=_n('slot')
_(oRH,fSH)
_(tMH,oRH)
}
tMH.wxXCkey=1
_(r,aLH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['node-modules/@tencent/stock-hq-core/components/Tab/Tab.wxml'] = [$gwx_XC_28, './node-modules/@tencent/stock-hq-core/components/Tab/Tab.wxml'];else __wxAppCode__['node-modules/@tencent/stock-hq-core/components/Tab/Tab.wxml'] = $gwx_XC_28( './node-modules/@tencent/stock-hq-core/components/Tab/Tab.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['node-modules/@tencent/stock-hq-core/components/Tab/Tab.wxss'] = setCssToHead([".",[1],"cont.",[1],"data-v-cc29bf2c,.",[1],"tab.",[1],"data-v-cc29bf2c{flex:1;flex-shrink:0;position:relative}\n.",[1],"cont .",[1],"notify.",[1],"data-v-cc29bf2c,.",[1],"tab .",[1],"notify.",[1],"data-v-cc29bf2c{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADYAAAAeCAYAAABnuu2GAAAAAXNSR0IArs4c6QAABXVJREFUWAnVWV1IVFsUXufMOKOjznRNDSyJoAKhh8p+QJGevBD3QlYW3YLotcJKRW+hUL34INgl6yEigqKIeynoPsTt6VJB04/aUxRFP5SlWP6MP5Mzzpk5rW/P2Yczv2kJzSxYrn32Xnuf+c7a62dvFZoj6br+C0/5jflX5nLmMoMLWM43TfGCAwb3sbzJ7FUUJcJyfogBbWX+nznE/DNpiF/eypybDpmSbhBjvEA1i07mKjyTpunBnh4lcO8eaW/fUnh4mCKfP5M+PS2G5/OPkpdHakkJ2RYtIufGjZS7aRPZly6Vr+jnRiNb74bssMqUwBiQjRW7mA9jQmRkRJ+8cEGZvn2bdL8fXT+FHOvWkbuhgXIqKuT7O7jRzgB12QGZFBiDWsBj/zDX6qGQPnXxouK/epX0QABzMoJcO3aQp6lJJ5sNGP5m/sMKLgGYAcrLihWw0mhLixJ6+jQjwMT/CEdlJRV1dupKYSFwdDCwNqkTA8zYfv/xYG3o1SsaPXKEIp8+Sd2MlAC38OxZabl66XNq3K+FT9UKS2UBKPz2mb4+Gu/qkgb6i40joqUJjDsQ/Q7Dp7D9Mt1SACXpy/XrFHr+HI/Iq4fQMIFxGyGdECgy1afw+1LRxJkzcqiZjaTa8cSNrSyqsAU5+kmzSkVTunbtEvlk8tw50l68MPvRcNbUkGvbNpo4dYrC/f0kdWOULA++9nYqPHhQ5Kix1laicNgcdR89Kvp9x47FRGJ3YyPZystpjPspGDT10Zjp7SXt3TvkuVJ+rJIWa8Ag8lS6kJ6zfDnlVlfTgpMniRwOTDHJVlYmxtSCaGUldTmhE4VCiaxz2olEKJc/iCUnkeJ2k6uuTqzlWLPGXB/vc23fTmpRUQIoqRS4e1c26+xsLdR+NagoOPmmtJacAWlftowK9++nydOnrd1J22P89a3WsCoFvV7K37mTENnk9ndyW1FV0tkijvXrKfjggZjiWLWKFAaHOako+OgRFezdi+FKWOx3ZjvKpNlWFP5r1yh/926K+aJYbo4U5IgGAM61a82ZAKMNDhJKNie3JQE8KHj/vuxKkOGhIdlXBmC1eMJCs6Up+NibN+Q5fpwUlyvttJyVK8kex7bFi6NzGBTA5axeTVxBiD6AmenpIf7QYp7i8Yh+AIv4fBR69izl+1CzGiSAIUSKglb2fktySiAfg7KVlpK7qSmtevGlS1Ry5UoMu1tazDnYWioXu/AzlddDkQtQM48fEydbcnJtCP/CVhTbEr6ZiljfIB1REecpUaUbnbMS2suXNHn+PLkPHKDAnTsp5wzv2yeChFUhMoVjVpSkzwiLjIyITlgsMjpK2sePws8iY2PCvwJp/AsT1eLi6KJEgyYwixnl4Del//JlEdU8bW305SbOgIkUQlqwhPJ4jfCHD6S9fy/8LIyt9vq1AAU9AMTW5DREOkfQ4MOH8dNjnnG8MWgAPibi83edp/hlvhMnSM3Pp4I9e+Sic5awGvzMuWGDACMXCPJ2tHPeytu8WURNfXxcDiWVOLMZ1CsStHz6HolkPNHdTR4k2STk2rJFfO34IfhQeGBAdGOL5XPyJ/Y1gJGEOpDTEdmXLKHJW7dkd0qJg6hB//4wMCyEWg2LWr6YfAF5kMeSEKoHCWzmyZNohWG3E9qS4FsanzJyVqxIG+ahjwOocbrGccSr8BcRYWaQt0E2E6KvUcH8ydG0Ez6W9YTTtAEK9yDdAJT1wJAmxBVB1Dy43BH3F1kNDKBwNWDce+Bq4EYUH9eIspFt0lVfT57mZgkKlzntVgxZByzu+g01VAdAsbViaq2MBvZDF6Yy3FvNmOFt5ClcOnXLQJHs92a0xfgHo1pGeQLuY571PyW+AsY5wM2z7emiAAAAAElFTkSuQmCC);background-repeat:no-repeat;background-size:contain;border-radius:2.133vmin 2.133vmin 2.133vmin 0;color:#fff;font-size:1.333vmin;height:3.467vmin;line-height:3.467vmin;position:absolute;right:-7.2vmin;text-align:center;top:2.133vmin;width:6.667vmin}\n",],undefined,{path:"./node-modules/@tencent/stock-hq-core/components/Tab/Tab.wxss"});
}$gwx_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_29 || [];
function gz$gwx_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tabbar _div data-v-27887785'])
Z([3,'__e'])
Z(z[1])
Z([3,'tabbar-scroll-wrapper _div data-v-27887785'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'touchstart']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'onTouchMove']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'touched']])
Z([3,'_span data-v-27887785'])
Z([3,'tabbar-row _div data-v-27887785'])
Z([[7],[3,'typeid']])
Z([3,'tabbarRow'])
Z([[7],[3,'indicator']])
Z([3,'tabbar-indicator _div data-v-27887785'])
Z([[7],[3,'indicatorStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_29=true;
var x=['./node-modules/@tencent/stock-hq-core/components/Tab/Tabbar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_29_1()
var hUH=_n('view')
_rz(z,hUH,'class',0,e,s,gg)
var oVH=_mz(z,'view',['bindtouchmove',1,'catchtouchstart',1,'class',2,'data-event-opts',3],[],e,s,gg)
var cWH=_v()
_(oVH,cWH)
if(_oz(z,5,e,s,gg)){cWH.wxVkey=1
var lYH=_n('label')
_rz(z,lYH,'class',6,e,s,gg)
_(cWH,lYH)
}
var aZH=_mz(z,'view',['class',7,'data-typeid',1,'id',2],[],e,s,gg)
var t1H=_n('slot')
_(aZH,t1H)
_(oVH,aZH)
var oXH=_v()
_(oVH,oXH)
if(_oz(z,10,e,s,gg)){oXH.wxVkey=1
var e2H=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
_(oXH,e2H)
}
cWH.wxXCkey=1
oXH.wxXCkey=1
_(hUH,oVH)
_(r,hUH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['node-modules/@tencent/stock-hq-core/components/Tab/Tabbar.wxml'] = [$gwx_XC_29, './node-modules/@tencent/stock-hq-core/components/Tab/Tabbar.wxml'];else __wxAppCode__['node-modules/@tencent/stock-hq-core/components/Tab/Tabbar.wxml'] = $gwx_XC_29( './node-modules/@tencent/stock-hq-core/components/Tab/Tabbar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['node-modules/@tencent/stock-hq-core/components/Tab/Tabbar.wxss'] = setCssToHead([".",[1],"tabbar-scroll-wrapper.",[1],"data-v-27887785{-webkit-overflow-scrolling:touch;overflow:scroll}\n.",[1],"tabbar-row.",[1],"data-v-27887785{display:flex;flex-direction:row}\n.",[1],"tabbar-indicator.",[1],"data-v-27887785{height:.4vmin;position:relative}\n.",[1],"data-v-27887785 .",[1],"tab,.",[1],"tabbar-indicator.",[1],"data-v-27887785{transition:all .2s cubic-bezier(.445,.05,.55,.95)}\n",],undefined,{path:"./node-modules/@tencent/stock-hq-core/components/Tab/Tabbar.wxss"});
}$gwx_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_30 || [];
function gz$gwx_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'privacy-container _div data-v-ce09b4a6'])
Z([3,'__l'])
Z([3,'__e'])
Z(z[2])
Z([[7],[3,'cancelText']])
Z([3,'data-v-ce09b4a6'])
Z([[7],[3,'confirmText']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'onConfirm']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'onCancel']]]]]]]]])
Z([[7],[3,'hasBottomBar']])
Z([1,true])
Z([[7],[3,'title']])
Z([[7],[3,'value']])
Z([3,'04251d05-1'])
Z([[4],[[5],[1,'default']]])
Z([[2,'==='],[[7],[3,'policyType']],[1,'privacy']])
Z([[4],[[5],[[5],[[5],[1,'_div']],[1,'data-v-ce09b4a6']],[1,'text-box']]])
Z([3,'index'])
Z([3,'privacyText'])
Z([[7],[3,'privacyDescs']])
Z(z[16])
Z([3,'_div data-v-ce09b4a6'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'privacyText']]],[1,'']]])
Z([[7],[3,'isMp']])
Z([3,'__i0__'])
Z([3,'pro'])
Z([[4],[[5],[[5],[[5],[1,0]],[1,1]],[1,2]]])
Z([3,'*this'])
Z(z[2])
Z([3,'bold _span data-v-ce09b4a6'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[8],'pro',[[7],[3,'pro']]])
Z([a,[[2,'+'],[[2,'+'],[1,'《'],[[6],[[6],[[7],[3,'protocols']],[[7],[3,'pro']]],[3,'text']]],[1,'》']]])
Z([3,'__i1__'])
Z(z[24])
Z([[4],[[5],[[5],[[5],[1,3]],[1,4]],[1,5]]])
Z(z[26])
Z(z[2])
Z(z[28])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[30])
Z([a,z[31][1]])
Z([3,'tip-box _div data-v-ce09b4a6'])
Z([3,'tip-text _div data-v-ce09b4a6'])
Z([3,'请点击“同意并继续”开始我们的服务，我们将以业界领先的信息安全技术，全力保护您的信息安全。'])
Z(z[42])
Z([3,'如您仍不同意，我们将为您提供”仅浏览“模式'])
Z([[2,'==='],[[7],[3,'policyType']],[1,'choose']])
Z(z[15])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[7],[3,'isMp']],[[7],[3,'syncDescMp']],[[7],[3,'syncDescH5']]]],[1,'']]])
Z([3,'text-box-bold _span data-v-ce09b4a6'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[7],[3,'isMp']],[[7],[3,'syncBoldDescMp']],[[7],[3,'syncBoldDescH5']]]],[1,'']]])
Z(z[41])
Z(z[42])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[7],[3,'isMp']],[[7],[3,'syncOtherDescMp']],[[7],[3,'syncOtherDescH5']]]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_30=true;
var x=['./node-modules/@tencent/wzq-privacy-policy-modal/PrivacyAndChoosePolicyModal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_30_1()
var o4H=_n('view')
_rz(z,o4H,'class',0,e,s,gg)
var x5H=_mz(z,'layer-modal',['bind:__l',1,'bind:cancel',1,'bind:confirm',2,'cancelButtonText',3,'class',4,'confirmButtonText',5,'data-event-opts',6,'hasBottomBar',7,'isAgreePrivacyAuthorization',8,'title',9,'visible',10,'vueId',11,'vueSlots',12],[],e,s,gg)
var o6H=_v()
_(x5H,o6H)
if(_oz(z,14,e,s,gg)){o6H.wxVkey=1
var c8H=_n('view')
_rz(z,c8H,'class',15,e,s,gg)
var o0H=_v()
_(c8H,o0H)
var cAI=function(lCI,oBI,aDI,gg){
var eFI=_n('view')
_rz(z,eFI,'class',20,lCI,oBI,gg)
var bGI=_oz(z,21,lCI,oBI,gg)
_(eFI,bGI)
_(aDI,eFI)
return aDI
}
o0H.wxXCkey=2
_2z(z,18,cAI,e,s,gg,o0H,'privacyText','index','index')
var h9H=_v()
_(c8H,h9H)
if(_oz(z,22,e,s,gg)){h9H.wxVkey=1
var oHI=_v()
_(h9H,oHI)
var xII=function(fKI,oJI,cLI,gg){
var oNI=_mz(z,'label',['bindtap',27,'class',1,'data-event-opts',2,'data-event-params',3],[],fKI,oJI,gg)
var cOI=_oz(z,31,fKI,oJI,gg)
_(oNI,cOI)
_(cLI,oNI)
return cLI
}
oHI.wxXCkey=2
_2z(z,25,xII,e,s,gg,oHI,'pro','__i0__','*this')
}
else{h9H.wxVkey=2
var oPI=_v()
_(h9H,oPI)
var lQI=function(tSI,aRI,eTI,gg){
var oVI=_mz(z,'label',['bindtap',36,'class',1,'data-event-opts',2,'data-event-params',3],[],tSI,aRI,gg)
var xWI=_oz(z,40,tSI,aRI,gg)
_(oVI,xWI)
_(eTI,oVI)
return eTI
}
oPI.wxXCkey=2
_2z(z,34,lQI,e,s,gg,oPI,'pro','__i1__','*this')
}
var oXI=_n('view')
_rz(z,oXI,'class',41,e,s,gg)
var fYI=_n('view')
_rz(z,fYI,'class',42,e,s,gg)
var cZI=_oz(z,43,e,s,gg)
_(fYI,cZI)
_(oXI,fYI)
var h1I=_n('view')
_rz(z,h1I,'class',44,e,s,gg)
var o2I=_oz(z,45,e,s,gg)
_(h1I,o2I)
_(oXI,h1I)
_(c8H,oXI)
h9H.wxXCkey=1
_(o6H,c8H)
}
var f7H=_v()
_(x5H,f7H)
if(_oz(z,46,e,s,gg)){f7H.wxVkey=1
var c3I=_n('view')
_rz(z,c3I,'class',47,e,s,gg)
var o4I=_oz(z,48,e,s,gg)
_(c3I,o4I)
var l5I=_n('label')
_rz(z,l5I,'class',49,e,s,gg)
var a6I=_oz(z,50,e,s,gg)
_(l5I,a6I)
_(c3I,l5I)
var t7I=_n('view')
_rz(z,t7I,'class',51,e,s,gg)
var e8I=_n('view')
_rz(z,e8I,'class',52,e,s,gg)
var b9I=_oz(z,53,e,s,gg)
_(e8I,b9I)
_(t7I,e8I)
_(c3I,t7I)
_(f7H,c3I)
}
o6H.wxXCkey=1
f7H.wxXCkey=1
_(o4H,x5H)
_(r,o4H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['node-modules/@tencent/wzq-privacy-policy-modal/PrivacyAndChoosePolicyModal.wxml'] = [$gwx_XC_30, './node-modules/@tencent/wzq-privacy-policy-modal/PrivacyAndChoosePolicyModal.wxml'];else __wxAppCode__['node-modules/@tencent/wzq-privacy-policy-modal/PrivacyAndChoosePolicyModal.wxml'] = $gwx_XC_30( './node-modules/@tencent/wzq-privacy-policy-modal/PrivacyAndChoosePolicyModal.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['node-modules/@tencent/wzq-privacy-policy-modal/PrivacyAndChoosePolicyModal.wxss'] = setCssToHead([".",[1],"text-box.",[1],"data-v-ce09b4a6{color:var(--color-heavygray);font-size:4.267vmin;line-height:8.533vmin;max-height:113.333vmin;overflow-y:scroll;padding:0 4vmin 4.267vmin;text-align:justify}\n.",[1],"text-box .",[1],"text-box-bold.",[1],"data-v-ce09b4a6{display:block;font-weight:600}\n.",[1],"text-box .",[1],"bold.",[1],"data-v-ce09b4a6{color:#576b95;font-weight:600}\n.",[1],"text-box .",[1],"tip-box.",[1],"data-v-ce09b4a6{margin-top:3.2vmin}\n.",[1],"text-box .",[1],"tip-text.",[1],"data-v-ce09b4a6{color:var(--color-lightgray-1);font-size:3.733vmin;line-height:6.133vmin}\n",],undefined,{path:"./node-modules/@tencent/wzq-privacy-policy-modal/PrivacyAndChoosePolicyModal.wxss"});
}$gwx_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_31 || [];
function gz$gwx_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'privacy-bar-container']],[1,'_div']],[1,'data-v-6bd19440']],[[2,'?:'],[[7],[3,'isMP']],[1,'mp-content'],[1,'h5-content']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'privacy-bar-inner _div data-v-6bd19440'])
Z([3,'icon icon-tips _span data-v-6bd19440'])
Z([3,'privacy-bar-text _span data-v-6bd19440'])
Z([a,[[2,'||'],[[7],[3,'tipsText']],[[7],[3,'defaultTipText']]]])
Z([3,'icon privacy-icon-right _span data-v-6bd19440'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_31=true;
var x=['./node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_31_1()
var xAJ=_mz(z,'view',['catchtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var oBJ=_n('view')
_rz(z,oBJ,'class',3,e,s,gg)
var fCJ=_n('label')
_rz(z,fCJ,'class',4,e,s,gg)
_(oBJ,fCJ)
var cDJ=_n('label')
_rz(z,cDJ,'class',5,e,s,gg)
var hEJ=_oz(z,6,e,s,gg)
_(cDJ,hEJ)
_(oBJ,cDJ)
var oFJ=_n('label')
_rz(z,oFJ,'class',7,e,s,gg)
_(oBJ,oFJ)
_(xAJ,oBJ)
_(r,xAJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyBar.wxml'] = [$gwx_XC_31, './node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyBar.wxml'];else __wxAppCode__['node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyBar.wxml'] = $gwx_XC_31( './node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyBar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyBar.wxss'] = setCssToHead([".",[1],"privacy-bar-container.",[1],"data-v-6bd19440{background-color:#fff;bottom:0;height:8.533vmin;position:fixed;width:100%}\n.",[1],"privacy-bar-container.",[1],"data-v-6bd19440,.",[1],"privacy-bar-container.",[1],"h5-content.",[1],"data-v-6bd19440{border-bottom:.133vmin solid var(--border-light);border-top:.133vmin solid var(--border-light)}\n.",[1],"privacy-bar-container.",[1],"h5-content.",[1],"data-v-6bd19440{overflow:hidden;position:absolute!important}\n.",[1],"privacy-bar-container .",[1],"privacy-bar-inner.",[1],"data-v-6bd19440{align-content:center;align-items:center;color:var(--color-heavygray);display:flex;flex-direction:row;font-size:3.467vmin;justify-content:center;line-height:5.333vmin;margin:1.6vmin auto}\n.",[1],"privacy-bar-container .",[1],"privacy-bar-inner .",[1],"icon.",[1],"data-v-6bd19440{background-position:50%;background-repeat:no-repeat;background-size:100% 100%;height:3.2vmin;width:3.2vmin}\n.",[1],"privacy-bar-container .",[1],"privacy-bar-inner .",[1],"icon-tips.",[1],"data-v-6bd19440{background-image:url(https://st.gtimg.com/design/5e13a6b8a72ae3d12d45a981e18054ab.png);height:4.267vmin;margin-right:1.067vmin;width:4.267vmin}\n.",[1],"privacy-bar-container .",[1],"privacy-bar-inner .",[1],"privacy-icon-right.",[1],"data-v-6bd19440{background-image:url(https://st.gtimg.com/design/debb2bea213de6ca264a84d1f65788a6.png);margin-left:1.067vmin}\n.",[1],"privacy-bar-container .",[1],"privacy-bar-inner .",[1],"privacy-bar-text.",[1],"data-v-6bd19440{padding-top:.267vmin}\n",],undefined,{path:"./node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyBar.wxss"});
}$gwx_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_32 || [];
function gz$gwx_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'privacy-container _div data-v-77550dce'])
Z([3,'__l'])
Z([3,'__e'])
Z(z[2])
Z([3,'不同意'])
Z([3,'data-v-77550dce'])
Z([3,'同意并继续'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'onConfirm']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'onCancel']]]]]]]]])
Z([[7],[3,'hasBottomBar']])
Z([1,true])
Z([[7],[3,'title']])
Z([[7],[3,'value']])
Z([3,'3425d4cf-1'])
Z([[4],[[5],[1,'default']]])
Z([[4],[[5],[[5],[[5],[1,'_div']],[1,'data-v-77550dce']],[1,'text-box']]])
Z([3,'index'])
Z([3,'privacyText'])
Z([[7],[3,'desc']])
Z(z[15])
Z([3,'_div data-v-77550dce'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'privacyText']]],[1,'']]])
Z([[7],[3,'isMp']])
Z([3,'__i0__'])
Z([3,'pro'])
Z([[4],[[5],[[5],[[5],[1,0]],[1,1]],[1,2]]])
Z([3,'*this'])
Z(z[2])
Z([3,'bold _span data-v-77550dce'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[8],'pro',[[7],[3,'pro']]])
Z([a,[[2,'+'],[[2,'+'],[1,'《'],[[6],[[6],[[7],[3,'protocols']],[[7],[3,'pro']]],[3,'text']]],[1,'》']]])
Z([3,'__i1__'])
Z(z[23])
Z([[4],[[5],[[5],[[5],[1,3]],[1,4]],[1,5]]])
Z(z[25])
Z(z[2])
Z(z[27])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[29])
Z([a,z[30][1]])
Z([3,'tip-box _div data-v-77550dce'])
Z([3,'tip-text _div data-v-77550dce'])
Z([3,'请点击“同意并继续”开始我们的服务，我们将以业界领先的信息安全技术，全力保护您的信息安全。'])
Z(z[41])
Z([3,'如您仍不同意，我们将为您提供”仅浏览“模式'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_32=true;
var x=['./node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyModal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_32_1()
var oHJ=_n('view')
_rz(z,oHJ,'class',0,e,s,gg)
var lIJ=_mz(z,'layer-modal',['bind:__l',1,'bind:cancel',1,'bind:confirm',2,'cancelButtonText',3,'class',4,'confirmButtonText',5,'data-event-opts',6,'hasBottomBar',7,'isAgreePrivacyAuthorization',8,'title',9,'visible',10,'vueId',11,'vueSlots',12],[],e,s,gg)
var aJJ=_n('view')
_rz(z,aJJ,'class',14,e,s,gg)
var eLJ=_v()
_(aJJ,eLJ)
var bMJ=function(xOJ,oNJ,oPJ,gg){
var cRJ=_n('view')
_rz(z,cRJ,'class',19,xOJ,oNJ,gg)
var hSJ=_oz(z,20,xOJ,oNJ,gg)
_(cRJ,hSJ)
_(oPJ,cRJ)
return oPJ
}
eLJ.wxXCkey=2
_2z(z,17,bMJ,e,s,gg,eLJ,'privacyText','index','index')
var tKJ=_v()
_(aJJ,tKJ)
if(_oz(z,21,e,s,gg)){tKJ.wxVkey=1
var oTJ=_v()
_(tKJ,oTJ)
var cUJ=function(lWJ,oVJ,aXJ,gg){
var eZJ=_mz(z,'label',['bindtap',26,'class',1,'data-event-opts',2,'data-event-params',3],[],lWJ,oVJ,gg)
var b1J=_oz(z,30,lWJ,oVJ,gg)
_(eZJ,b1J)
_(aXJ,eZJ)
return aXJ
}
oTJ.wxXCkey=2
_2z(z,24,cUJ,e,s,gg,oTJ,'pro','__i0__','*this')
}
else{tKJ.wxVkey=2
var o2J=_v()
_(tKJ,o2J)
var x3J=function(f5J,o4J,c6J,gg){
var o8J=_mz(z,'label',['bindtap',35,'class',1,'data-event-opts',2,'data-event-params',3],[],f5J,o4J,gg)
var c9J=_oz(z,39,f5J,o4J,gg)
_(o8J,c9J)
_(c6J,o8J)
return c6J
}
o2J.wxXCkey=2
_2z(z,33,x3J,e,s,gg,o2J,'pro','__i1__','*this')
}
var o0J=_n('view')
_rz(z,o0J,'class',40,e,s,gg)
var lAK=_n('view')
_rz(z,lAK,'class',41,e,s,gg)
var aBK=_oz(z,42,e,s,gg)
_(lAK,aBK)
_(o0J,lAK)
var tCK=_n('view')
_rz(z,tCK,'class',43,e,s,gg)
var eDK=_oz(z,44,e,s,gg)
_(tCK,eDK)
_(o0J,tCK)
_(aJJ,o0J)
tKJ.wxXCkey=1
_(lIJ,aJJ)
_(oHJ,lIJ)
_(r,oHJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyModal.wxml'] = [$gwx_XC_32, './node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyModal.wxml'];else __wxAppCode__['node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyModal.wxml'] = $gwx_XC_32( './node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyModal.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyModal.wxss'] = setCssToHead([".",[1],"text-box.",[1],"data-v-77550dce{color:var(--color-heavygray);font-size:4.267vmin;line-height:8.533vmin;max-height:113.333vmin;overflow-y:scroll;padding:0 4vmin 4.267vmin;text-align:justify}\n.",[1],"text-box .",[1],"blue.",[1],"data-v-77550dce{color:var(--color-link);font-family:PingFangSC-Semibold}\n.",[1],"text-box .",[1],"bold.",[1],"data-v-77550dce{color:#576b95;font-weight:600}\n.",[1],"text-box .",[1],"check-text.",[1],"data-v-77550dce{align-items:baseline;display:flex;margin:1.6vmin 0}\n.",[1],"text-box .",[1],"check-box.",[1],"data-v-77550dce{height:3.733vmin;margin-right:2.133vmin;position:relative;width:5.867vmin}\n.",[1],"text-box .",[1],"check-box .",[1],"check-box-check.",[1],"data-v-77550dce{height:1.467vmin;width:2.133vmin}\n.",[1],"text-box .",[1],"check-box .",[1],"check-box-inner.",[1],"data-v-77550dce{align-items:center;border:.267vmin solid #98a0b3;border-radius:50%;box-sizing:border-box;display:flex;height:3.733vmin;justify-content:center;left:0;margin-top:.267vmin;position:absolute;top:0;width:3.733vmin;z-index:1}\n.",[1],"text-box .",[1],"check-box.",[1],"check-box-checked .",[1],"check-box-inner.",[1],"data-v-77550dce{background:var(--color-red);border-color:var(--color-red);color:var(--fill-2)}\n.",[1],"text-box .",[1],"tip-box.",[1],"data-v-77550dce{margin-top:3.2vmin}\n.",[1],"text-box .",[1],"tip-text.",[1],"data-v-77550dce{color:var(--color-lightgray-1);font-size:3.733vmin;line-height:6.133vmin}\n.",[1],"skin-black .",[1],"text-box.",[1],"data-v-77550dce{color:#a7b0c4}\n",],undefined,{path:"./node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyModal.wxss"});
}$gwx_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_33 || [];
function gz$gwx_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'false'])
Z([[4],[[5],[[5],[[5],[[5],[1,'modal-container']],[1,'_div']],[1,'data-v-4196aa92']],[[7],[3,'rootClass']]]])
Z([[2,'!'],[[7],[3,'visible']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'content-container']],[1,'_div']],[1,'data-v-4196aa92']],[[2,'?:'],[[7],[3,'hasBottomBar']],[1,'has-bottom-bar'],[1,'']]]])
Z([3,'title _div data-v-4196aa92'])
Z([a,[[7],[3,'title']]])
Z([[7],[3,'showCloseBtn']])
Z([3,'__e'])
Z([3,'close-button _div data-v-4196aa92'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'modal-content _div data-v-4196aa92'])
Z([[6],[[7],[3,'$slots']],[3,'default']])
Z([3,'modal-content-text _div data-v-4196aa92'])
Z([a,[[7],[3,'content']]])
Z([[7],[3,'showModalButtons']])
Z([3,'modal-buttons _div data-v-4196aa92'])
Z([[7],[3,'showCancelButton']])
Z(z[7])
Z([3,'modal-button _div data-v-4196aa92'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[7],[3,'cancelButtonText']]])
Z([[7],[3,'isAgreePrivacyAuthorization']])
Z(z[7])
Z([[4],[[5],[[5],[[5],[1,'data-v-4196aa92']],[1,'modal-button']],[1,'active']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'agree-btn'])
Z([3,'agreePrivacyAuthorization'])
Z([a,[[7],[3,'confirmButtonText']]])
Z(z[7])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-4196aa92']],[1,'modal-button']],[1,'active']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e3']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[25])
Z([a,z[27][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_33=true;
var x=['./node-modules/@tencent/wzq-privacy-policy-modal/components/layerModal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_33_1()
var oFK=_mz(z,'view',['catchtouchmove',0,'class',1,'hidden',1],[],e,s,gg)
var xGK=_n('view')
_rz(z,xGK,'class',3,e,s,gg)
var cJK=_n('view')
_rz(z,cJK,'class',4,e,s,gg)
var hKK=_oz(z,5,e,s,gg)
_(cJK,hKK)
_(xGK,cJK)
var oHK=_v()
_(xGK,oHK)
if(_oz(z,6,e,s,gg)){oHK.wxVkey=1
var oLK=_mz(z,'view',['catchtap',7,'class',1,'data-event-opts',2],[],e,s,gg)
_(oHK,oLK)
}
var cMK=_n('view')
_rz(z,cMK,'class',10,e,s,gg)
var oNK=_v()
_(cMK,oNK)
if(_oz(z,11,e,s,gg)){oNK.wxVkey=1
var lOK=_n('slot')
_(oNK,lOK)
}
else{oNK.wxVkey=2
var aPK=_n('view')
_rz(z,aPK,'class',12,e,s,gg)
var tQK=_oz(z,13,e,s,gg)
_(aPK,tQK)
_(oNK,aPK)
}
oNK.wxXCkey=1
_(xGK,cMK)
var fIK=_v()
_(xGK,fIK)
if(_oz(z,14,e,s,gg)){fIK.wxVkey=1
var eRK=_n('view')
_rz(z,eRK,'class',15,e,s,gg)
var bSK=_v()
_(eRK,bSK)
if(_oz(z,16,e,s,gg)){bSK.wxVkey=1
var xUK=_mz(z,'view',['catchtap',17,'class',1,'data-event-opts',2],[],e,s,gg)
var oVK=_oz(z,20,e,s,gg)
_(xUK,oVK)
_(bSK,xUK)
}
var oTK=_v()
_(eRK,oTK)
if(_oz(z,21,e,s,gg)){oTK.wxVkey=1
var fWK=_mz(z,'button',['catchtap',22,'class',1,'data-event-opts',2,'id',3,'openType',4],[],e,s,gg)
var cXK=_oz(z,27,e,s,gg)
_(fWK,cXK)
_(oTK,fWK)
}
else{oTK.wxVkey=2
var hYK=_mz(z,'view',['catchtap',28,'class',1,'data-event-opts',2,'id',3],[],e,s,gg)
var oZK=_oz(z,32,e,s,gg)
_(hYK,oZK)
_(oTK,hYK)
}
bSK.wxXCkey=1
oTK.wxXCkey=1
oTK.wxXCkey=3
_(fIK,eRK)
}
oHK.wxXCkey=1
fIK.wxXCkey=1
fIK.wxXCkey=3
_(oFK,xGK)
_(r,oFK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['node-modules/@tencent/wzq-privacy-policy-modal/components/layerModal.wxml'] = [$gwx_XC_33, './node-modules/@tencent/wzq-privacy-policy-modal/components/layerModal.wxml'];else __wxAppCode__['node-modules/@tencent/wzq-privacy-policy-modal/components/layerModal.wxml'] = $gwx_XC_33( './node-modules/@tencent/wzq-privacy-policy-modal/components/layerModal.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['node-modules/@tencent/wzq-privacy-policy-modal/components/layerModal.wxss'] = setCssToHead([".",[1],"modal-container.",[1],"data-v-4196aa92{background-color:rgba(0,0,0,.6);border-bottom:.133vmin solid #e9ebf0;bottom:0;color:#262e40;height:100%;left:0;position:fixed;width:100%;z-index:500}\n.",[1],"modal-container.",[1],"btn-fill .",[1],"content-container .",[1],"modal-buttons.",[1],"data-v-4196aa92{padding:0 3.2vmin}\n.",[1],"modal-container.",[1],"btn-fill .",[1],"content-container .",[1],"modal-buttons .",[1],"modal-button.",[1],"data-v-4196aa92{width:100%}\n.",[1],"content-container.",[1],"data-v-4196aa92{background-color:#fff;border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin;bottom:0;color:#262e40;padding-bottom:6.667vmin;position:absolute;width:100%}\n.",[1],"skin-black .",[1],"content-container.",[1],"data-v-4196aa92{background-color:#171d28;color:#f0f1f5}\n.",[1],"content-container .",[1],"title.",[1],"data-v-4196aa92{font-family:PingFangSC-Semibold;font-size:4.8vmin;height:15.2vmin;line-height:15.2vmin;position:relative;text-align:center}\n.",[1],"content-container .",[1],"close-button.",[1],"data-v-4196aa92{background-image:url(https://st.gtimg.com/design/a6d00cd9b7bf647bebda9875bd5b1301.png);background-position:50%;background-repeat:no-repeat;background-size:2.667vmin 2.667vmin;height:5.867vmin;position:absolute;right:2.4vmin;top:4.533vmin;width:5.867vmin}\n.",[1],"content-container .",[1],"modal-content-text.",[1],"data-v-4196aa92{color:var(--color-heavygray);font-size:3.733vmin;line-height:6.133vmin;max-height:30.667vmin;overflow-y:scroll;padding:1.6vmin 4vmin 3.2vmin;text-align:justify}\n.",[1],"skin-black .",[1],"content-container .",[1],"modal-content-text.",[1],"data-v-4196aa92{color:#a7b0c4}\n.",[1],"content-container .",[1],"modal-buttons.",[1],"data-v-4196aa92{display:flex;font-size:4.267vmin;margin-bottom:2.133vmin;padding:0 4vmin}\n.",[1],"content-container .",[1],"modal-buttons .",[1],"modal-button.",[1],"data-v-4196aa92{border:.267vmin solid var(--color-red);border-radius:1.067vmin;box-sizing:border-box;color:var(--color-red);font-size:4.267vmin;font-weight:500;height:11.733vmin;line-height:11.733vmin;margin-right:4vmin;text-align:center;width:44.4vmin}\n.",[1],"content-container .",[1],"modal-buttons .",[1],"modal-button.",[1],"data-v-4196aa92:last-child{background-color:var(--color-red);color:#fff;margin-right:0;opacity:.5}\n.",[1],"content-container .",[1],"modal-buttons .",[1],"modal-button:last-child.active.data-v-4196aa92{opacity:1}\n",],undefined,{path:"./node-modules/@tencent/wzq-privacy-policy-modal/components/layerModal.wxss"});
}$gwx_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_34 || [];
function gz$gwx_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'c6997f9c-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_34=true;
var x=['./pages/custom-tabbar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_34_1()
var o2K=_mz(z,'nav-bar',['bind:__l',0,'vueId',1],[],e,s,gg)
_(r,o2K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/custom-tabbar/index.wxml'] = [$gwx_XC_34, './pages/custom-tabbar/index.wxml'];else __wxAppCode__['pages/custom-tabbar/index.wxml'] = $gwx_XC_34( './pages/custom-tabbar/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/custom-tabbar/index.wxss'] = setCssToHead([".",[1],"root-nav-bar{bottom:0;left:0;position:fixed}\n",],undefined,{path:"./pages/custom-tabbar/index.wxss"});
}$gwx_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_35 || [];
function gz$gwx_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'account-index-container _div'])
Z([3,'__l'])
Z([3,'a98b8716-1'])
Z([[7],[3,'pageStatus']])
Z([3,'status-wrapper _div'])
Z(z[1])
Z(z[3])
Z([3,'a98b8716-2'])
Z(z[1])
Z([3,'__e'])
Z([3,'vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^mounted']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]]])
Z([3,'accountCom'])
Z([[7],[3,'premoteMixin']])
Z([3,'a98b8716-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_35=true;
var x=['./pages/index/account/main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_35_1()
var a4K=_n('view')
_rz(z,a4K,'class',0,e,s,gg)
var e6K=_mz(z,'mp-privacy-dialog',['bind:__l',1,'vueId',1],[],e,s,gg)
_(a4K,e6K)
var t5K=_v()
_(a4K,t5K)
if(_oz(z,3,e,s,gg)){t5K.wxVkey=1
var b7K=_n('view')
_rz(z,b7K,'class',4,e,s,gg)
var o8K=_mz(z,'st-status',['bind:__l',5,'type',1,'vueId',2],[],e,s,gg)
_(b7K,o8K)
_(t5K,b7K)
}
var x9K=_mz(z,'account-com',['bind:__l',8,'bind:mounted',1,'class',2,'data-event-opts',3,'data-ref',4,'premoteMixin',5,'vueId',6],[],e,s,gg)
_(a4K,x9K)
t5K.wxXCkey=1
t5K.wxXCkey=3
_(r,a4K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/account/main.wxml'] = [$gwx_XC_35, './pages/index/account/main.wxml'];else __wxAppCode__['pages/index/account/main.wxml'] = $gwx_XC_35( './pages/index/account/main.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/index/account/main.wxss'] = setCssToHead([".",[1],"account-index-container{background:#f5f6f9;height:100%}\n.",[1],"account-index-container .",[1],"status-wrapper{height:100%}\n",],undefined,{path:"./pages/index/account/main.wxss"});
}$gwx_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_36 || [];
function gz$gwx_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'contaienr _div data-v-c8021ca2'])
Z([3,'__l'])
Z([3,'data-v-c8021ca2'])
Z([3,'68ff0a6d-1'])
Z(z[1])
Z([3,'__e'])
Z([3,'data-v-c8021ca2 vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^onDiscoverMounted']],[[4],[[5],[[4],[[5],[1,'onDiscoverMounted']]]]]]]]])
Z([3,'discover'])
Z([[7],[3,'isOnShow']])
Z([[7],[3,'premoteMixin']])
Z([3,'68ff0a6d-2'])
Z([[7],[3,'pageStatus']])
Z([3,'loading-container _div data-v-c8021ca2'])
Z(z[1])
Z(z[2])
Z(z[12])
Z([3,'68ff0a6d-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_36=true;
var x=['./pages/index/discover/main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_36_1()
var fAL=_n('view')
_rz(z,fAL,'class',0,e,s,gg)
var hCL=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(fAL,hCL)
var oDL=_mz(z,'discover',['bind:__l',4,'bind:onDiscoverMounted',1,'class',2,'data-event-opts',3,'data-ref',4,'isOnShow',5,'premoteMixin',6,'vueId',7],[],e,s,gg)
_(fAL,oDL)
var cBL=_v()
_(fAL,cBL)
if(_oz(z,12,e,s,gg)){cBL.wxVkey=1
var cEL=_n('view')
_rz(z,cEL,'class',13,e,s,gg)
var oFL=_mz(z,'st-status',['bind:__l',14,'class',1,'type',2,'vueId',3],[],e,s,gg)
_(cEL,oFL)
_(cBL,cEL)
}
cBL.wxXCkey=1
cBL.wxXCkey=3
_(r,fAL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/discover/main.wxml'] = [$gwx_XC_36, './pages/index/discover/main.wxml'];else __wxAppCode__['pages/index/discover/main.wxml'] = $gwx_XC_36( './pages/index/discover/main.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/index/discover/main.wxss'] = setCssToHead([".",[1],"loading-container.",[1],"data-v-c8021ca2{height:100vh;left:0;position:fixed;top:0;width:100%}\n",],undefined,{path:"./pages/index/discover/main.wxss"});
}$gwx_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_37 || [];
function gz$gwx_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'index-wrapper']],[[2,'+'],[1,'skin-'],[[7],[3,'skin']]]],[[2,'?:'],[[7],[3,'showPrivacyPolicyBar']],[1,'showPrivacyPolicyBar'],[1,'']]],[[2,'?:'],[[2,'||'],[[2,'==='],[[7],[3,'currentTabId']],[1,'position']],[[7],[3,'isEmptyRecommend']]],[1,'show-logo'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'silentSubscribe']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'skin']])
Z([3,'__l'])
Z([3,'8dd740cc-1'])
Z(z[4])
Z(z[0])
Z(z[0])
Z([3,'vue-ref'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^getBarHeight']],[[4],[[5],[[4],[[5],[1,'setHeight']]]]]]]],[[4],[[5],[[5],[1,'^getTitleHeight']],[[4],[[5],[[4],[[5],[1,'setTHeight']]]]]]]]])
Z([3,'topbar'])
Z([3,'choose'])
Z([[7],[3,'hideTitle']])
Z([[7],[3,'premoteMixin']])
Z([3,'8dd740cc-2'])
Z([3,'delivery-marquee-wzqxcx'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showLazyComponents']],[[7],[3,'premoteMixin']]],[[6],[[7],[3,'premoteMixin']],[3,'Marquee']]])
Z(z[4])
Z([[6],[[7],[3,'premoteMixin']],[3,'Marquee']])
Z([3,'augmented'])
Z([3,'8dd740cc-3'])
Z([[4],[[5],[1,'default']]])
Z([[6],[[7],[3,'$root']],[3,'m0']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showLazyComponents']],[[7],[3,'premoteMixin']]],[[6],[[7],[3,'premoteMixin']],[3,'MarqueeDialogAdv']]])
Z(z[4])
Z([[6],[[6],[[7],[3,'$root']],[3,'m1']],[3,'isDialogShow']])
Z([[6],[[7],[3,'premoteMixin']],[3,'MarqueeDialogAdv']])
Z([[2,'+'],[[2,'+'],[1,'8dd740cc-4'],[1,',']],[1,'8dd740cc-3']])
Z(z[4])
Z(z[0])
Z(z[0])
Z(z[0])
Z(z[0])
Z(z[0])
Z(z[9])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^refreshTabStatusForTrade']],[[4],[[5],[[4],[[5],[1,'onRefreshTabStatusForTrade']]]]]]]],[[4],[[5],[[5],[1,'^setSwiperHeight']],[[4],[[5],[[4],[[5],[1,'onSetSwiperHeight']]]]]]]],[[4],[[5],[[5],[1,'^showPolicyModal']],[[4],[[5],[[4],[[5],[1,'showPrivacyPolicyModal']]]]]]]],[[4],[[5],[[5],[1,'^afterSwitchTab']],[[4],[[5],[[4],[[5],[1,'onAfterSwitchTab']]]]]]]],[[4],[[5],[[5],[1,'^onEmptyRecommend']],[[4],[[5],[[4],[[5],[1,'onEmptyRecommend']]]]]]]]])
Z([3,'portfolio'])
Z([3,'scoped'])
Z([3,'index-portfolio-yy-activity-choose-recommend'])
Z([[6],[[7],[3,'premoteMixin']],[3,'ChooseBasketRedpoint']])
Z([[7],[3,'protocolStatus']])
Z([[7],[3,'redpockets']])
Z([[7],[3,'showPosition']])
Z([[7],[3,'showPrivacyPolicyBar']])
Z(z[3])
Z([[7],[3,'titleHeight']])
Z([3,'8dd740cc-5'])
Z([[4],[[5],[[5],[[5],[1,'yy-activity-choose-recommend']],[1,'default']],[1,'trade-assets']]])
Z([3,'trade-assets'])
Z([[2,'&&'],[[7],[3,'showPosition']],[[7],[3,'isLoadPlugin']]])
Z(z[4])
Z([[7],[3,'currTabId']])
Z([3,'trade-position'])
Z([[7],[3,'swiperHeight']])
Z([[2,'+'],[[2,'+'],[1,'8dd740cc-6'],[1,',']],[1,'8dd740cc-5']])
Z([[2,'&&'],[[7],[3,'showLazyComponents']],[[7],[3,'isInitiativeTask']]])
Z(z[4])
Z([3,'8dd740cc-8'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isPc']]],[[7],[3,'isLoadPlugin']]])
Z([[7],[3,'isBindUser']])
Z(z[4])
Z([3,'8dd740cc-9'])
Z(z[43])
Z(z[4])
Z([3,'8dd740cc-10'])
Z([3,'delivery-globalcurtainadv-wzqxcx'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showLazyComponents']],[[7],[3,'premoteMixin']]],[[6],[[7],[3,'premoteMixin']],[3,'GlobalCurtainAdv']]])
Z(z[4])
Z([[6],[[7],[3,'premoteMixin']],[3,'GlobalCurtainAdv']])
Z([3,'8dd740cc-11'])
Z(z[66])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showLazyComponents']],[[7],[3,'premoteMixin']]],[[6],[[7],[3,'premoteMixin']],[3,'NewStock']]])
Z(z[4])
Z([[6],[[7],[3,'premoteMixin']],[3,'NewStock']])
Z([3,'8dd740cc-12'])
Z([3,'delivery-bubble-wzqxcx'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showLazyComponents']],[[7],[3,'premoteMixin']]],[[6],[[7],[3,'premoteMixin']],[3,'BubbleMpwzqAll']]])
Z(z[4])
Z([[6],[[7],[3,'premoteMixin']],[3,'BubbleMpwzqAll']])
Z([3,'8dd740cc-13'])
Z([3,'delivery-welcome'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'showLazyComponents']],[[7],[3,'premoteMixin']]],[[6],[[7],[3,'premoteMixin']],[3,'Welcome']]],[[7],[3,'showWelcome']]])
Z(z[4])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^triggleFollow']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]]])
Z([[6],[[7],[3,'premoteMixin']],[3,'Welcome']])
Z([3,'8dd740cc-14'])
Z(z[4])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e1']]]]]]]]])
Z([[7],[3,'showFollowGuide']])
Z([3,'Iy000p000q012'])
Z([3,'8dd740cc-15'])
Z([3,'delivery-bottom-banner'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showLazyComponents']],[[7],[3,'premoteMixin']]],[[6],[[7],[3,'premoteMixin']],[3,'GlobalBottomBanner']]])
Z(z[4])
Z([[6],[[7],[3,'premoteMixin']],[3,'GlobalBottomBanner']])
Z([3,'8dd740cc-16'])
Z(z[4])
Z(z[0])
Z(z[0])
Z(z[0])
Z(z[0])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^updatePolicyType']],[[4],[[5],[[4],[[5],[1,'onUpdatePolicyType']]]]]]]],[[4],[[5],[[5],[1,'^chooseConfirm']],[[4],[[5],[[4],[[5],[1,'onChooseConfirm']]]]]]]],[[4],[[5],[[5],[1,'^refreshList']],[[4],[[5],[[4],[[5],[1,'onChooseRefresh']]]]]]]],[[4],[[5],[[5],[1,'^showErrorModal']],[[4],[[5],[[4],[[5],[1,'handleShowErrorModal']]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'isPrivacyPolicyModalShow']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([[7],[3,'policyType']])
Z([[7],[3,'openSource']])
Z([[7],[3,'isPrivacyPolicyModalShow']])
Z([3,'8dd740cc-17'])
Z(z[44])
Z(z[0])
Z(z[4])
Z([[4],[[5],[[4],[[5],[[5],[1,'^PrivacyPolicyBarClick']],[[4],[[5],[[4],[[5],[1,'handlePolicyBarClick']]]]]]]]])
Z([3,'8dd740cc-18'])
Z(z[4])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'showSyncModal']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([[7],[3,'showSyncModal']])
Z([3,'8dd740cc-19'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_37=true;
var x=['./pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_37_1()
var aHL=_mz(z,'view',['bindtap',0,'class',1,'data-event-opts',1,'data-st-theme',2],[],e,s,gg)
var oLL=_mz(z,'mp-privacy-dialog',['bind:__l',4,'vueId',1],[],e,s,gg)
_(aHL,oLL)
var xML=_mz(z,'top-bar',['bind:__l',6,'bind:getBarHeight',1,'bind:getTitleHeight',2,'class',3,'data-event-opts',4,'data-ref',5,'from',6,'hideTitle',7,'premoteMixin',8,'vueId',9],[],e,s,gg)
_(aHL,xML)
var oNL=_n('view')
var fOL=_n('view')
_rz(z,fOL,'class',16,e,s,gg)
var cPL=_v()
_(fOL,cPL)
if(_oz(z,17,e,s,gg)){cPL.wxVkey=1
var hQL=_mz(z,'marquee-wzqxcx',['bind:__l',18,'premote',1,'scopedSlotsCompiler',2,'vueId',3,'vueSlots',4],[],e,s,gg)
var oRL=_v()
_(hQL,oRL)
if(_oz(z,23,e,s,gg)){oRL.wxVkey=1
var cSL=_v()
_(oRL,cSL)
if(_oz(z,24,e,s,gg)){cSL.wxVkey=1
var oTL=_mz(z,'marquee-dialog-adv',['bind:__l',25,'isShow',1,'premote',2,'vueId',3],[],e,s,gg)
_(cSL,oTL)
}
cSL.wxXCkey=1
cSL.wxXCkey=3
}
oRL.wxXCkey=1
oRL.wxXCkey=3
_(cPL,hQL)
}
cPL.wxXCkey=1
cPL.wxXCkey=3
_(oNL,fOL)
var lUL=_mz(z,'portfolio',['bind:__l',29,'bind:afterSwitchTab',1,'bind:onEmptyRecommend',2,'bind:refreshTabStatusForTrade',3,'bind:setSwiperHeight',4,'bind:showPolicyModal',5,'class',6,'data-event-opts',7,'data-ref',8,'data-vue-generic',9,'premote',11,'protocolStatus',12,'redpockets',13,'showPosition',14,'showPrivacyPolicyBar',15,'skin',16,'titleHeight',17,'vueId',18,'vueSlots',19],['wx-scoped-slots-yy-activity-choose-recommend',10],e,s,gg)
var tWL=_n('view')
_rz(z,tWL,'slot',49,e,s,gg)
_(lUL,tWL)
var aVL=_v()
_(lUL,aVL)
if(_oz(z,50,e,s,gg)){aVL.wxVkey=1
var eXL=_mz(z,'broker-asset-hold-stock',['bind:__l',51,'currentTabId',1,'slot',2,'swiperHeight',3,'vueId',4],[],e,s,gg)
_(aVL,eXL)
}
aVL.wxXCkey=1
aVL.wxXCkey=3
_(oNL,lUL)
_(aHL,oNL)
var tIL=_v()
_(aHL,tIL)
if(_oz(z,56,e,s,gg)){tIL.wxVkey=1
var bYL=_mz(z,'task',['bind:__l',57,'vueId',1],[],e,s,gg)
_(tIL,bYL)
}
var eJL=_v()
_(aHL,eJL)
if(_oz(z,59,e,s,gg)){eJL.wxVkey=1
var oZL=_v()
_(eJL,oZL)
if(_oz(z,60,e,s,gg)){oZL.wxVkey=1
var o2L=_mz(z,'preload-plugin',['bind:__l',61,'vueId',1],[],e,s,gg)
_(oZL,o2L)
}
var x1L=_v()
_(eJL,x1L)
if(_oz(z,63,e,s,gg)){x1L.wxVkey=1
var f3L=_mz(z,'broker-password',['bind:__l',64,'vueId',1],[],e,s,gg)
_(x1L,f3L)
}
oZL.wxXCkey=1
oZL.wxXCkey=3
x1L.wxXCkey=1
x1L.wxXCkey=3
}
var c4L=_n('view')
_rz(z,c4L,'class',66,e,s,gg)
var h5L=_v()
_(c4L,h5L)
if(_oz(z,67,e,s,gg)){h5L.wxVkey=1
var o6L=_mz(z,'global-curtain-adv',['bind:__l',68,'premote',1,'vueId',2],[],e,s,gg)
_(h5L,o6L)
}
h5L.wxXCkey=1
h5L.wxXCkey=3
_(aHL,c4L)
var c7L=_n('view')
_rz(z,c7L,'class',71,e,s,gg)
var o8L=_v()
_(c7L,o8L)
if(_oz(z,72,e,s,gg)){o8L.wxVkey=1
var l9L=_mz(z,'new-stock-curtain',['bind:__l',73,'premote',1,'vueId',2],[],e,s,gg)
_(o8L,l9L)
}
o8L.wxXCkey=1
o8L.wxXCkey=3
_(aHL,c7L)
var a0L=_n('view')
_rz(z,a0L,'class',76,e,s,gg)
var tAM=_v()
_(a0L,tAM)
if(_oz(z,77,e,s,gg)){tAM.wxVkey=1
var eBM=_mz(z,'bubble-wzqxcx',['bind:__l',78,'premote',1,'vueId',2],[],e,s,gg)
_(tAM,eBM)
}
tAM.wxXCkey=1
tAM.wxXCkey=3
_(aHL,a0L)
var bCM=_n('view')
_rz(z,bCM,'class',81,e,s,gg)
var oDM=_v()
_(bCM,oDM)
if(_oz(z,82,e,s,gg)){oDM.wxVkey=1
var xEM=_mz(z,'welcome',['bind:__l',83,'bind:triggleFollow',1,'data-event-opts',2,'premote',3,'vueId',4],[],e,s,gg)
_(oDM,xEM)
}
var oFM=_mz(z,'follow-guide',['bind:__l',88,'bind:close',1,'data-event-opts',2,'show',3,'stat',4,'vueId',5],[],e,s,gg)
_(bCM,oFM)
oDM.wxXCkey=1
oDM.wxXCkey=3
_(aHL,bCM)
var fGM=_n('view')
_rz(z,fGM,'class',94,e,s,gg)
var cHM=_v()
_(fGM,cHM)
if(_oz(z,95,e,s,gg)){cHM.wxVkey=1
var hIM=_mz(z,'bottom-banner',['bind:__l',96,'premote',1,'vueId',2],[],e,s,gg)
_(cHM,hIM)
}
cHM.wxXCkey=1
cHM.wxXCkey=3
_(aHL,fGM)
var oJM=_mz(z,'privacy-and-choose-policy-modal',['bind:__l',99,'bind:chooseConfirm',1,'bind:input',2,'bind:refreshList',3,'bind:showErrorModal',4,'bind:updatePolicyType',5,'data-event-opts',6,'policyType',7,'source',8,'value',9,'vueId',10],[],e,s,gg)
_(aHL,oJM)
var bKL=_v()
_(aHL,bKL)
if(_oz(z,110,e,s,gg)){bKL.wxVkey=1
var cKM=_mz(z,'privacy-policy-bar',['bind:PrivacyPolicyBarClick',111,'bind:__l',1,'data-event-opts',2,'vueId',3],[],e,s,gg)
_(bKL,cKM)
}
var oLM=_mz(z,'portfolio-sync-modal',['bind:__l',115,'bind:input',1,'data-event-opts',2,'value',3,'vueId',4],[],e,s,gg)
_(aHL,oLM)
tIL.wxXCkey=1
tIL.wxXCkey=3
eJL.wxXCkey=1
eJL.wxXCkey=3
bKL.wxXCkey=1
bKL.wxXCkey=3
_(r,aHL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/index.wxml'] = [$gwx_XC_37, './pages/index/index.wxml'];else __wxAppCode__['pages/index/index.wxml'] = $gwx_XC_37( './pages/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/index/index.wxss'] = setCssToHead([[2,"./pages/index/index.wxss"]],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/index/index.wxss:1:1124)",{path:"./pages/index/index.wxss"});
}$gwx_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_38 || [];
function gz$gwx_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([[7],[3,'isCurrent']])
Z([[7],[3,'realId']])
Z([[7],[3,'scodeList']])
Z([3,'8dd740cc-7'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_38=true;
var x=['./pages/index/index-portfolio-yy-activity-choose-recommend.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_38_1()
var aNM=_mz(z,'choose-recommend',['bind:__l',0,'isCurrent',1,'realId',1,'scodeList',2,'vueId',3],[],e,s,gg)
_(r,aNM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/index-portfolio-yy-activity-choose-recommend.wxml'] = [$gwx_XC_38, './pages/index/index-portfolio-yy-activity-choose-recommend.wxml'];else __wxAppCode__['pages/index/index-portfolio-yy-activity-choose-recommend.wxml'] = $gwx_XC_38( './pages/index/index-portfolio-yy-activity-choose-recommend.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/index/index-portfolio-yy-activity-choose-recommend.wxss'] = setCssToHead([[2,"./pages/index/index.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/index/index-portfolio-yy-activity-choose-recommend.wxss:1:1124)",{path:"./pages/index/index-portfolio-yy-activity-choose-recommend.wxss"});
}$gwx_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_39 || [];
function gz$gwx_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'_div data-v-0cce768e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'skin']])
Z([3,'__l'])
Z([3,'data-v-0cce768e'])
Z([3,'66ac96b4-1'])
Z(z[4])
Z(z[0])
Z(z[0])
Z([3,'top-bar data-v-0cce768e vue-ref'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^getBarHeight']],[[4],[[5],[[4],[[5],[1,'setHeight']]]]]]]],[[4],[[5],[[5],[1,'^getTitleHeight']],[[4],[[5],[[4],[[5],[1,'setTHeight']]]]]]]]])
Z([3,'topBar'])
Z([3,'hq'])
Z([[7],[3,'hideTitle']])
Z([[7],[3,'premoteMixin']])
Z([3,'66ac96b4-2'])
Z(z[0])
Z(z[0])
Z(z[0])
Z(z[0])
Z([3,'scroll-wrapper data-v-0cce768e'])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'refresherpulling']],[[4],[[5],[[4],[[5],[[5],[1,'startpull']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'refresherrestore']],[[4],[[5],[[4],[[5],[[5],[1,'pullEnd']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'refresherrefresh']],[[4],[[5],[[4],[[5],[[5],[1,'pullrefresh']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'skin']],[1,'black']],[1,'white'],[1,'black']])
Z([3,'true'])
Z([3,'100'])
Z([[7],[3,'triggered']])
Z([[7],[3,'specifiedTop']])
Z([1,true])
Z([[7],[3,'scrollStyle']])
Z([3,'scroll-container _div data-v-0cce768e'])
Z(z[4])
Z(z[0])
Z([3,'market-wrapper data-v-0cce768e vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^dataReady']],[[4],[[5],[[4],[[5],[1,'dataReady']]]]]]]]])
Z(z[13])
Z([[7],[3,'isHstabRefresh']])
Z([[7],[3,'isHstabShow']])
Z(z[15])
Z([[7],[3,'queryData']])
Z([[7],[3,'safeTop']])
Z([[7],[3,'scrollTop']])
Z(z[3])
Z([3,'66ac96b4-3'])
Z(z[4])
Z(z[0])
Z(z[5])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'showPrivacyPolicy']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([[7],[3,'showPrivacyPolicy']])
Z([3,'66ac96b4-4'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_39=true;
var x=['./pages/index/market.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_39_1()
var ePM=_mz(z,'view',['catchtap',0,'class',1,'data-event-opts',1,'data-st-theme',2],[],e,s,gg)
var bQM=_mz(z,'mp-privacy-dialog',['bind:__l',4,'class',1,'vueId',2],[],e,s,gg)
_(ePM,bQM)
var oRM=_mz(z,'top-bar',['bind:__l',7,'bind:getBarHeight',1,'bind:getTitleHeight',2,'class',3,'data-event-opts',4,'data-ref',5,'from',6,'hideTitle',7,'premoteMixin',8,'vueId',9],[],e,s,gg)
_(ePM,oRM)
var xSM=_mz(z,'scroll-view',['bindrefresherpulling',17,'bindrefresherrefresh',1,'bindrefresherrestore',2,'bindscroll',3,'class',4,'data-event-opts',5,'refresherDefaultStyle',6,'refresherEnabled',7,'refresherThreshold',8,'refresherTriggered',9,'scrollTop',10,'scrollY',11,'style',12],[],e,s,gg)
var oTM=_n('view')
_rz(z,oTM,'class',30,e,s,gg)
var fUM=_mz(z,'market',['bind:__l',31,'bind:dataReady',1,'class',2,'data-event-opts',3,'data-ref',4,'isHstabRefresh',5,'isHstabShow',6,'premoteMixin',7,'queryData',8,'safeTop',9,'scrollTop',10,'skin',11,'vueId',12],[],e,s,gg)
_(oTM,fUM)
_(xSM,oTM)
_(ePM,xSM)
var cVM=_mz(z,'privacy-policy-modal',['bind:__l',44,'bind:input',1,'class',2,'data-event-opts',3,'value',4,'vueId',5],[],e,s,gg)
_(ePM,cVM)
_(r,ePM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/market.wxml'] = [$gwx_XC_39, './pages/index/market.wxml'];else __wxAppCode__['pages/index/market.wxml'] = $gwx_XC_39( './pages/index/market.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/index/market.wxss'] = setCssToHead([".",[1],"data-v-d85e1b4e .",[1],"st-status{position:absolute}\n.",[1],"scroll-wrapper.",[1],"data-v-0cce768e{box-sizing:border-box;color:var(--color-heavygray);position:relative}\n.",[1],"scroll-container.",[1],"data-v-0cce768e{background-image:linear-gradient(180deg,hsla(0,0%,100%,.6),hsla(0,0%,100%,0));background-position:0 0;background-repeat:no-repeat;background-size:100% 22.667vmin}\n.",[1],"tabbar-move-up.",[1],"data-v-0cce768e{transition-timing-function:ease-out}\n.",[1],"tabbar-move-down.",[1],"data-v-0cce768e{transition-timing-function:ease-in}\n.",[1],"counter-wrapper.",[1],"data-v-0cce768e{bottom:4.267vmin;display:flex;justify-content:center;left:0;position:fixed;right:0;z-index:10}\n.",[1],"counter-wrapper .",[1],"counter-container.",[1],"data-v-0cce768e{align-items:center;background-color:var(--fill-2);border:.133vmin solid var(--border-light);border-radius:3.733vmin;box-shadow:0 1.067vmin 1.067vmin rgba(0,0,0,.04);color:var(--color-lightgray-2);display:flex;font-size:3.2vmin;height:6.4vmin;justify-content:center;width:16.933vmin}\n.",[1],"counter-wrapper .",[1],"counter-num.",[1],"data-v-0cce768e{color:var(--color-blue)}\n.",[1],"counter-wrapper .",[1],"counter-line.",[1],"data-v-0cce768e{margin:0 1.067vmin}\n",],undefined,{path:"./pages/index/market.wxss"});
}$gwx_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_40 || [];
function gz$gwx_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sortable-captions _div data-v-b23cc744'])
Z([3,'stock-title _div data-v-b23cc744'])
Z([3,'股票'])
Z([3,'caption-group _div data-v-b23cc744'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-b23cc744'])
Z([[7],[3,'currentSort']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^sort']],[[4],[[5],[[4],[[5],[1,'sort']]]]]]]]])
Z([[7],[3,'currentPriceConfig']])
Z([3,'67d76d93-1'])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z([[7],[3,'currentZDFConfig']])
Z([3,'67d76d93-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_40=true;
var x=['./pages/index/portfolio/components/CaptionBar/CaptionBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_40_1()
var oXM=_n('view')
_rz(z,oXM,'class',0,e,s,gg)
var cYM=_n('view')
_rz(z,cYM,'class',1,e,s,gg)
var oZM=_oz(z,2,e,s,gg)
_(cYM,oZM)
_(oXM,cYM)
var l1M=_n('view')
_rz(z,l1M,'class',3,e,s,gg)
var a2M=_mz(z,'caption-item',['bind:__l',4,'bind:sort',1,'class',2,'currentSort',3,'data-event-opts',4,'sortCaptions',5,'vueId',6],[],e,s,gg)
_(l1M,a2M)
var t3M=_mz(z,'caption-item',['bind:__l',11,'bind:sort',1,'class',2,'currentSort',3,'data-event-opts',4,'sortCaptions',5,'vueId',6],[],e,s,gg)
_(l1M,t3M)
_(oXM,l1M)
_(r,oXM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/portfolio/components/CaptionBar/CaptionBar.wxml'] = [$gwx_XC_40, './pages/index/portfolio/components/CaptionBar/CaptionBar.wxml'];else __wxAppCode__['pages/index/portfolio/components/CaptionBar/CaptionBar.wxml'] = $gwx_XC_40( './pages/index/portfolio/components/CaptionBar/CaptionBar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/index/portfolio/components/CaptionBar/CaptionBar.wxss'] = setCssToHead([".",[1],"sortable-captions.",[1],"data-v-b23cc744{align-items:center;background-color:var(--fill-2);display:flex;justify-content:space-between}\n.",[1],"sortable-captions .",[1],"stock-title.",[1],"data-v-b23cc744{color:var(--text-color-4);font-size:3.2vmin;line-height:4.533vmin;padding-left:3.2vmin}\n.",[1],"caption-group.",[1],"data-v-b23cc744{display:flex;flex-direction:row}\n",],undefined,{path:"./pages/index/portfolio/components/CaptionBar/CaptionBar.wxss"});
}$gwx_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_41 || [];
function gz$gwx_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[1,'caption']],[1,'layout']],[1,'layout-align-start-center']],[1,'flex-pack-start']],[1,'_div']],[1,'data-v-6bf24172']],[[4],[[5],[[2,'?:'],[[6],[[7],[3,'sortCaptions']],[3,'orderBy']],[1,'sortable'],[1,'']]]]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-6bf24172']],[1,'caption-name']],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'sortCaptions']],[3,'orderBy']],[[2,'!='],[[7],[3,'order']],[1,0]]],[1,'activated'],[1,'']]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'sortCaptions']],[3,'text']]],[1,'']]])
Z([[2,'||'],[[6],[[7],[3,'sortCaptions']],[3,'orderBy']],[[6],[[7],[3,'sortCaptions']],[3,'isOrderBtnShow']]])
Z([3,'caption-arrow _span data-v-6bf24172'])
Z([[4],[[5],[[5],[[5],[[5],[1,'up']],[1,'_i']],[1,'data-v-6bf24172']],[[2,'?:'],[[7],[3,'asc']],[1,'activated'],[1,'']]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'down']],[1,'_i']],[1,'data-v-6bf24172']],[[2,'?:'],[[7],[3,'desc']],[1,'activated'],[1,'']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_41=true;
var x=['./pages/index/portfolio/components/CaptionBar/CaptionItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_41_1()
var b5M=_mz(z,'view',['catchtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var x7M=_n('view')
_rz(z,x7M,'class',3,e,s,gg)
var o8M=_oz(z,4,e,s,gg)
_(x7M,o8M)
_(b5M,x7M)
var o6M=_v()
_(b5M,o6M)
if(_oz(z,5,e,s,gg)){o6M.wxVkey=1
var f9M=_n('label')
_rz(z,f9M,'class',6,e,s,gg)
var c0M=_n('view')
_rz(z,c0M,'class',7,e,s,gg)
_(f9M,c0M)
var hAN=_n('view')
_rz(z,hAN,'class',8,e,s,gg)
_(f9M,hAN)
_(o6M,f9M)
}
o6M.wxXCkey=1
_(r,b5M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/portfolio/components/CaptionBar/CaptionItem.wxml'] = [$gwx_XC_41, './pages/index/portfolio/components/CaptionBar/CaptionItem.wxml'];else __wxAppCode__['pages/index/portfolio/components/CaptionBar/CaptionItem.wxml'] = $gwx_XC_41( './pages/index/portfolio/components/CaptionBar/CaptionItem.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/index/portfolio/components/CaptionBar/CaptionItem.wxss'] = setCssToHead([".",[1],"layout.",[1],"data-v-6bf24172{display:flex}\n.",[1],"layout-align-center-center.",[1],"data-v-6bf24172,.",[1],"layout-align-start-center.",[1],"data-v-6bf24172{align-items:center;justify-content:center}\n.",[1],"layout-align-start-center.",[1],"data-v-6bf24172{justify-content:flex-start}\n.",[1],"layout-align-space-between.",[1],"data-v-6bf24172{justify-content:space-between}\n.",[1],"layout-align-start.",[1],"data-v-6bf24172{justify-content:flex-start}\n.",[1],"flex-1.",[1],"data-v-6bf24172{flex:1}\n.",[1],"align-r.",[1],"data-v-6bf24172{text-align:right}\n.",[1],"caption.",[1],"data-v-6bf24172{box-sizing:border-box;color:var(--text-color-4);font-size:3.2vmin;justify-content:flex-end;line-height:4.533vmin;padding:2vmin 3.2vmin;white-space:nowrap;width:21.333vmin}\n.",[1],"caption .",[1],"activated.",[1],"data-v-6bf24172{color:var(--color-heavygray)}\n.",[1],"caption-arrow.",[1],"data-v-6bf24172{margin-left:1.067vmin}\n.",[1],"caption-arrow .",[1],"up.",[1],"data-v-6bf24172{border-color:transparent transparent var(--color-lightgray-2) transparent;border-style:dashed dashed solid;border-width:.933vmin .8vmin;display:block;font-size:0;height:0;overflow:hidden;width:0}\n.",[1],"caption-arrow .",[1],"up.",[1],"activated.",[1],"data-v-6bf24172{border-color:transparent transparent var(--color-heavygray) transparent}\n.",[1],"caption-arrow .",[1],"down.",[1],"data-v-6bf24172{border-color:var(--color-lightgray-2) transparent transparent transparent;border-style:solid dashed dashed;border-width:.933vmin .8vmin;display:block;font-size:0;height:0;margin-top:.8vmin;overflow:hidden;width:0}\n.",[1],"caption-arrow .",[1],"down.",[1],"activated.",[1],"data-v-6bf24172{border-color:var(--color-heavygray) transparent transparent transparent}\n",],undefined,{path:"./pages/index/portfolio/components/CaptionBar/CaptionItem.wxss"});
}$gwx_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_42 || [];
function gz$gwx_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[1,'caption']],[1,'layout']],[1,'layout-align-start-center']],[1,'flex-pack-start']],[1,'_div']],[1,'data-v-6d7cf1e3']],[[4],[[5],[[2,'?:'],[[6],[[7],[3,'sortConfig']],[3,'orderBy']],[1,'sortable'],[1,'']]]]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-6d7cf1e3']],[1,'caption-name']],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'sortConfig']],[3,'orderBy']],[[2,'!='],[[7],[3,'order']],[1,0]]],[1,'activated'],[1,'']]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'sortConfig']],[3,'text']]],[1,'']]])
Z([[2,'||'],[[6],[[7],[3,'sortConfig']],[3,'orderBy']],[[6],[[7],[3,'sortConfig']],[3,'isOrderBtnShow']]])
Z([3,'caption-arrow _span data-v-6d7cf1e3'])
Z([[4],[[5],[[5],[[5],[[5],[1,'up']],[1,'_i']],[1,'data-v-6d7cf1e3']],[[2,'?:'],[[7],[3,'asc']],[1,'activated'],[1,'']]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'down']],[1,'_i']],[1,'data-v-6d7cf1e3']],[[2,'?:'],[[7],[3,'desc']],[1,'activated'],[1,'']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_42=true;
var x=['./pages/index/portfolio/components/SortableCaption/mpCaption.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_42_1()
var cCN=_mz(z,'view',['catchtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var lEN=_n('view')
_rz(z,lEN,'class',3,e,s,gg)
var aFN=_oz(z,4,e,s,gg)
_(lEN,aFN)
_(cCN,lEN)
var oDN=_v()
_(cCN,oDN)
if(_oz(z,5,e,s,gg)){oDN.wxVkey=1
var tGN=_n('label')
_rz(z,tGN,'class',6,e,s,gg)
var eHN=_n('view')
_rz(z,eHN,'class',7,e,s,gg)
_(tGN,eHN)
var bIN=_n('view')
_rz(z,bIN,'class',8,e,s,gg)
_(tGN,bIN)
_(oDN,tGN)
}
oDN.wxXCkey=1
_(r,cCN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/portfolio/components/SortableCaption/mpCaption.wxml'] = [$gwx_XC_42, './pages/index/portfolio/components/SortableCaption/mpCaption.wxml'];else __wxAppCode__['pages/index/portfolio/components/SortableCaption/mpCaption.wxml'] = $gwx_XC_42( './pages/index/portfolio/components/SortableCaption/mpCaption.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/index/portfolio/components/SortableCaption/mpCaption.wxss'] = setCssToHead([".",[1],"layout.",[1],"data-v-6d7cf1e3{display:flex}\n.",[1],"layout-align-center-center.",[1],"data-v-6d7cf1e3,.",[1],"layout-align-start-center.",[1],"data-v-6d7cf1e3{align-items:center;justify-content:center}\n.",[1],"layout-align-start-center.",[1],"data-v-6d7cf1e3{justify-content:flex-start}\n.",[1],"layout-align-space-between.",[1],"data-v-6d7cf1e3{justify-content:space-between}\n.",[1],"layout-align-start.",[1],"data-v-6d7cf1e3{justify-content:flex-start}\n.",[1],"flex-1.",[1],"data-v-6d7cf1e3{flex:1}\n.",[1],"align-r.",[1],"data-v-6d7cf1e3{text-align:right}\n.",[1],"caption.",[1],"data-v-6d7cf1e3{box-sizing:border-box;color:var(--text-color-4);font-size:3.2vmin;justify-content:flex-end;line-height:4.533vmin;padding:2vmin 3.2vmin;white-space:nowrap}\n.",[1],"caption .",[1],"activated.",[1],"data-v-6d7cf1e3{color:var(--color-heavygray)}\n.",[1],"caption-arrow.",[1],"data-v-6d7cf1e3{margin-left:1.067vmin}\n.",[1],"caption-arrow .",[1],"up.",[1],"data-v-6d7cf1e3{border-color:transparent transparent var(--color-lightgray-2) transparent;border-style:dashed dashed solid;border-width:.933vmin .8vmin;display:block;font-size:0;height:0;overflow:hidden;width:0}\n.",[1],"caption-arrow .",[1],"up.",[1],"activated.",[1],"data-v-6d7cf1e3{border-color:transparent transparent var(--color-heavygray) transparent}\n.",[1],"caption-arrow .",[1],"down.",[1],"data-v-6d7cf1e3{border-color:var(--color-lightgray-2) transparent transparent transparent;border-style:solid dashed dashed;border-width:.933vmin .8vmin;display:block;font-size:0;height:0;margin-top:.8vmin;overflow:hidden;width:0}\n.",[1],"caption-arrow .",[1],"down.",[1],"activated.",[1],"data-v-6d7cf1e3{border-color:var(--color-heavygray) transparent transparent transparent}\n",],undefined,{path:"./pages/index/portfolio/components/SortableCaption/mpCaption.wxss"});
}$gwx_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_43 || [];
function gz$gwx_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'add-stock _div data-v-3d9324d6'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'icon icon-add-bold _i data-v-3d9324d6'])
Z([3,'_span data-v-3d9324d6'])
Z([a,[[2,'+'],[1,'添加'],[[2,'?:'],[[2,'==='],[[7],[3,'market']],[1,'FUND']],[1,'基金'],[1,'股票']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_43=true;
var x=['./pages/index/portfolio/components/choose/addStock.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_43_1()
var xKN=_mz(z,'view',['catchtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var oLN=_n('view')
_rz(z,oLN,'class',3,e,s,gg)
_(xKN,oLN)
var fMN=_n('label')
_rz(z,fMN,'class',4,e,s,gg)
var cNN=_oz(z,5,e,s,gg)
_(fMN,cNN)
_(xKN,fMN)
_(r,xKN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/portfolio/components/choose/addStock.wxml'] = [$gwx_XC_43, './pages/index/portfolio/components/choose/addStock.wxml'];else __wxAppCode__['pages/index/portfolio/components/choose/addStock.wxml'] = $gwx_XC_43( './pages/index/portfolio/components/choose/addStock.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/index/portfolio/components/choose/addStock.wxss'] = setCssToHead([".",[1],"add-stock.",[1],"data-v-3d9324d6{align-items:center;border-bottom-left-radius:2.133vmin;border-bottom-right-radius:2.133vmin;color:var(--text-color-4);display:flex;font-size:3.2vmin;height:10.667vmin;justify-content:center;line-height:2.933vmin;text-align:center}\n.",[1],"add-stock .",[1],"icon-add-bold.",[1],"data-v-3d9324d6{background-image:url(https://st.gtimg.com/design/23201aed35b4c1d87e4e9f2d20602fa8.png);background-position:50%;background-repeat:no-repeat;background-size:100%;height:3.2vmin;margin-right:.533vmin;width:3.2vmin}\n",],undefined,{path:"./pages/index/portfolio/components/choose/addStock.wxss"});
}$gwx_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_44 || [];
function gz$gwx_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'container']],[1,'_div']],[1,'data-v-2389eb48']],[[2,'?:'],[[2,'==='],[[7],[3,'layout']],[1,'vertical']],[1,'layout-column vertical'],[1,'horizontal']]],[[7],[3,'skin']]]])
Z([3,'icon _div data-v-2389eb48'])
Z([3,'text _p data-v-2389eb48'])
Z([a,[[2,'||'],[[7],[3,'text']],[1,'暂无内容']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_44=true;
var x=['./pages/index/portfolio/components/empty.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_44_1()
var oPN=_n('view')
_rz(z,oPN,'class',0,e,s,gg)
var cQN=_n('view')
_rz(z,cQN,'class',1,e,s,gg)
_(oPN,cQN)
var oRN=_n('view')
_rz(z,oRN,'class',2,e,s,gg)
var lSN=_oz(z,3,e,s,gg)
_(oRN,lSN)
_(oPN,oRN)
_(r,oPN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/portfolio/components/empty.wxml'] = [$gwx_XC_44, './pages/index/portfolio/components/empty.wxml'];else __wxAppCode__['pages/index/portfolio/components/empty.wxml'] = $gwx_XC_44( './pages/index/portfolio/components/empty.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/index/portfolio/components/empty.wxss'] = setCssToHead([".",[1],"quote-animate.",[1],"data-v-2389eb48{transition:background-color .3s linear,color .3s linear}\n.",[1],"bg-quote-rise.",[1],"data-v-2389eb48{background-color:#fcd6d6!important}\n.",[1],"bg-quote-drop.",[1],"data-v-2389eb48{background-color:#cff1d9!important}\n.",[1],"red.",[1],"data-v-2389eb48{color:var(--color-red)!important}\n.",[1],"equal.",[1],"data-v-2389eb48{color:var(--color-gray)!important}\n.",[1],"green.",[1],"data-v-2389eb48{color:var(--color-green)!important}\n.",[1],"snp-red.",[1],"data-v-2389eb48{color:red;display:inline!important}\n.",[1],"snp-blue.",[1],"data-v-2389eb48{color:#3077ec;display:inline!important}\n.",[1],"news-link.",[1],"data-v-2389eb48{border-bottom:.4vmin dashed #007aff;color:#1f2126;display:inline!important}\n.",[1],"news-text .",[1],"list wx-div wx-span.",[1],"data-v-2389eb48{display:inline-block}\n[data-theme\x3dlight] .",[1],"tap-on.",[1],"data-v-2389eb48:active{background:#e8e8e8!important}\n[data-theme\x3ddark] .",[1],"bg-quote-rise.",[1],"data-v-2389eb48{background-color:#4b2428!important}\n[data-theme\x3ddark] .",[1],"bg-quote-drop.",[1],"data-v-2389eb48{background-color:#2a5236!important}\n[data-theme\x3ddark] .",[1],"red.",[1],"data-v-2389eb48{color:#e63535!important}\n[data-theme\x3ddark] .",[1],"equal.",[1],"data-v-2389eb48{color:#a7b0c4}\n[data-theme\x3ddark] .",[1],"green.",[1],"data-v-2389eb48{color:#1caa3c!important}\n.",[1],"layout.",[1],"data-v-2389eb48{display:flex}\n.",[1],"layout-align-center-center.",[1],"data-v-2389eb48,.",[1],"layout-align-start-center.",[1],"data-v-2389eb48{align-items:center;justify-content:center}\n.",[1],"layout-align-start-center.",[1],"data-v-2389eb48{justify-content:flex-start}\n.",[1],"layout-align-space-between.",[1],"data-v-2389eb48{justify-content:space-between}\n.",[1],"layout-align-start.",[1],"data-v-2389eb48{justify-content:flex-start}\n.",[1],"flex-1.",[1],"data-v-2389eb48{flex:1}\n.",[1],"align-r.",[1],"data-v-2389eb48{text-align:right}\n.",[1],"container.",[1],"data-v-2389eb48{align-items:center;display:flex;flex-direction:column;height:100%;justify-content:center;position:relative;width:100%}\n[data-theme\x3dlight] .",[1],"container.",[1],"data-v-2389eb48{background:#fff}\n[data-theme\x3ddark] .",[1],"container.",[1],"data-v-2389eb48{background:#12161f}\n.",[1],"icon.",[1],"data-v-2389eb48{background-image:url(https://st.gtimg.com/design/4edfbb8847c6e70b2fe1a59b12f0ec00.png);background-repeat:no-repeat;background-size:contain;height:16vmin;width:13.333vmin}\n.",[1],"text.",[1],"data-v-2389eb48{color:var(--text-color-5);font-size:3.733vmin;line-height:3.733vmin;margin-top:3.2vmin}\n[data-theme\x3dlight] .",[1],"text.",[1],"data-v-2389eb48{color:#a7b0c4}\n[data-theme\x3ddark] .",[1],"text.",[1],"data-v-2389eb48{color:#69738c}\n.",[1],"horizontal.",[1],"data-v-2389eb48{min-height:16vmin}\n.",[1],"horizontal .",[1],"icon.",[1],"data-v-2389eb48{height:5.867vmin;margin-right:2.4vmin;width:4.933vmin}\n.",[1],"horizontal .",[1],"text.",[1],"data-v-2389eb48{margin-top:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/index/portfolio/components/empty.wxss:1:2182)",{path:"./pages/index/portfolio/components/empty.wxss"});
}$gwx_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_45 || [];
function gz$gwx_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tabbar tabbar-mp tabbar-nopadding data-v-5a66ce6c'])
Z([3,'tabbar-scroll-view'])
Z([[2,'+'],[1,'tab-'],[[7],[3,'currTabBarIndex']]])
Z([1,true])
Z(z[3])
Z([3,'i'])
Z([3,'tab'])
Z([[7],[3,'tabs']])
Z([3,'id'])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'cont']],[1,'tab']],[1,'_div']],[1,'data-v-5a66ce6c']],[[4],[[5],[[2,'?:'],[[2,'==='],[[7],[3,'currTab']],[[7],[3,'i']]],[1,'selected'],[1,'']]]]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'afterSwitchTab']],[[4],[[5],[[7],[3,'i']]]]]]]]]]]])
Z([[2,'+'],[1,'tab-'],[[7],[3,'i']]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'tab']],[3,'name']]],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'basketRedPoint']],[[2,'=='],[[6],[[7],[3,'tab']],[3,'id']],[1,1000]]],[[7],[3,'showRedPoint']]])
Z([3,'redPoint _div data-v-5a66ce6c'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_45=true;
var x=['./pages/index/portfolio/components/mpTabbar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_45_1()
var tUN=_mz(z,'scroll-view',['class',0,'id',1,'scrollIntoView',1,'scrollWithAnimation',2,'scrollX',3],[],e,s,gg)
var eVN=_v()
_(tUN,eVN)
var bWN=function(xYN,oXN,oZN,gg){
var c2N=_mz(z,'view',['bindtap',9,'class',1,'data-event-opts',2,'id',3],[],xYN,oXN,gg)
var o4N=_oz(z,13,xYN,oXN,gg)
_(c2N,o4N)
var h3N=_v()
_(c2N,h3N)
if(_oz(z,14,xYN,oXN,gg)){h3N.wxVkey=1
var c5N=_n('view')
_rz(z,c5N,'class',15,xYN,oXN,gg)
_(h3N,c5N)
}
h3N.wxXCkey=1
_(oZN,c2N)
return oZN
}
eVN.wxXCkey=2
_2z(z,7,bWN,e,s,gg,eVN,'tab','i','id')
_(r,tUN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/portfolio/components/mpTabbar.wxml'] = [$gwx_XC_45, './pages/index/portfolio/components/mpTabbar.wxml'];else __wxAppCode__['pages/index/portfolio/components/mpTabbar.wxml'] = $gwx_XC_45( './pages/index/portfolio/components/mpTabbar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/index/portfolio/components/mpTabbar.wxss'] = setCssToHead([".",[1],"tabbar-mp.",[1],"data-v-5a66ce6c{align-items:center;display:flex;flex-direction:row;flex-wrap:nowrap;white-space:nowrap}\n.",[1],"tabbar.",[1],"data-v-5a66ce6c{flex:1;overflow:auto;padding-bottom:1.067vmin;position:relative}\n.",[1],"tabbar.",[1],"data-v-5a66ce6c .",[1],"tabbar-scroll-wrapper{overflow:hidden;overflow-x:auto}\n.",[1],"tabbar.",[1],"data-v-5a66ce6c .",[1],"tabbar-scroll-wrapper::-webkit-scrollbar{display:none}\n.",[1],"tabbar .",[1],"cont.",[1],"data-v-5a66ce6c,.",[1],"tabbar.",[1],"data-v-5a66ce6c .",[1],"cont{flex:none;padding:0 2.667vmin}\n.",[1],"tabbar .",[1],"cont.",[1],"data-v-5a66ce6c:first-child,.",[1],"tabbar.",[1],"data-v-5a66ce6c .",[1],"cont:first-child{padding-left:3.2vmin}\n.",[1],"tabbar .",[1],"cont:first-child.selected.data-v-5a66ce6c:after,.",[1],"tabbar.",[1],"data-v-5a66ce6c .",[1],"cont:first-child.selected:after{right:calc(50% - .667vmin)}\n.",[1],"tabbar .",[1],"tab.",[1],"data-v-5a66ce6c,.",[1],"tabbar.",[1],"data-v-5a66ce6c .",[1],"tab{color:var(--text-color-2);flex:none;font-size:3.733vmin;line-height:5.333vmin;min-width:5.333vmin;padding-bottom:3.2vmin;padding-top:3.2vmin;text-align:center}\n.",[1],"tabbar .",[1],"tab.",[1],"selected.",[1],"data-v-5a66ce6c,.",[1],"tabbar.",[1],"data-v-5a66ce6c .",[1],"tab.",[1],"selected{color:var(--text-color-1);font-weight:500;position:relative}\n.",[1],"tabbar .",[1],"tab.",[1],"selected.",[1],"data-v-5a66ce6c:after,.",[1],"tabbar.",[1],"data-v-5a66ce6c .",[1],"tab.",[1],"selected:after{background-color:var(--color-red);border-radius:.4vmin;bottom:1.867vmin;box-sizing:border-box;content:\x22\x22;height:.8vmin;position:absolute;right:50%;transform:translateX(50%);width:3.2vmin}\n.",[1],"tabbar .",[1],"tab.",[1],"data-v-5a66ce6c{display:inline-block;position:relative}\n.",[1],"tabbar .",[1],"tab .",[1],"redPoint.",[1],"data-v-5a66ce6c{background-color:var(--color-red);border-radius:1.6vmin;display:block;height:3.2vmin;position:absolute;right:0;top:1.333vmin;transform:scale(.5);transform-origin:0 center;width:3.2vmin}\n.",[1],"tabbar-nopadding.",[1],"data-v-5a66ce6c{padding-bottom:0!important}\n",],undefined,{path:"./pages/index/portfolio/components/mpTabbar.wxss"});
}$gwx_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_46 || [];
function gz$gwx_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-choose-index _div data-v-63ebbeda vue-ref'])
Z([3,'chooseIndex'])
Z([3,'transform:translateZ(0);'])
Z([3,'trade-assets'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'slide-header']],[1,'_div']],[1,'data-v-63ebbeda']],[1,'vue-ref']],[[2,'?:'],[[2,'!'],[[7],[3,'headerTopShow']]],[1,'holdplace-hidden'],[1,'']]]])
Z([3,'chooseHeader'])
Z([3,'yy-adv_choose_marquee'])
Z([[7],[3,'isAllStock']])
Z([3,'tabbar-container mp _div data-v-63ebbeda'])
Z([[7],[3,'premote']])
Z([3,'__l'])
Z([3,'tabbar tabbar-mp tabbar-nopadding data-v-63ebbeda'])
Z([[7],[3,'pageShow']])
Z([[7],[3,'tabs']])
Z([3,'f72b5164-1'])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-63ebbeda']],[1,'options']],[[7],[3,'skin']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'gotoBatch']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'optionsbtn _div data-v-63ebbeda'])
Z([3,'guide-icon'])
Z([3,'yy-adv_zx_top_banner'])
Z(z[7])
Z(z[15])
Z(z[15])
Z(z[15])
Z(z[15])
Z([3,'sub-swiper data-v-63ebbeda'])
Z([[7],[3,'currentTabIndex']])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'mpBindChange']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchstart']],[[4],[[5],[[4],[[5],[[5],[1,'mpTouchstartView']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'transition']],[[4],[[5],[[4],[[5],[[5],[1,'onSwiperTransition']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'animationfinish']],[[4],[[5],[[4],[[5],[[5],[1,'onSwiperAnimationFinish']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'250'])
Z([3,'-1px'])
Z(z[30])
Z([[2,'+'],[[2,'+'],[1,'height:'],[[7],[3,'swiperHeight']]],[1,';']])
Z([3,'ii'])
Z([3,'t'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z([3,'id'])
Z([[6],[[7],[3,'events']],[3,'touchend']])
Z([[6],[[7],[3,'events']],[3,'touchmove']])
Z([[6],[[7],[3,'events']],[3,'touchstart']])
Z([3,'data-v-63ebbeda'])
Z([[2,'==='],[[6],[[6],[[7],[3,'t']],[3,'$orig']],[3,'id']],[[6],[[6],[[7],[3,'tabs']],[1,0]],[3,'id']]])
Z([[2,'==='],[[6],[[6],[[7],[3,'t']],[3,'$orig']],[3,'id']],[[6],[[6],[[7],[3,'tabs']],[[2,'-'],[[6],[[7],[3,'tabs']],[3,'length']],[1,1]]],[3,'id']]])
Z([[7],[3,'tabStatus']])
Z(z[10])
Z(z[15])
Z(z[40])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleError']],[[4],[[5],[[4],[[5],[1,'retryData']]]]]]]]])
Z(z[43])
Z([[2,'+'],[1,'f72b5164-2-'],[[7],[3,'ii']]])
Z([3,'swiper-content-container _div data-v-63ebbeda'])
Z([[2,'==='],[[6],[[6],[[7],[3,'t']],[3,'$orig']],[3,'id']],[1,'position']])
Z([3,'trade-position'])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[6],[[7],[3,'t']],[3,'$orig']],[3,'id']],[1,'position']],[[2,'!='],[[6],[[6],[[7],[3,'t']],[3,'$orig']],[3,'id']],[[7],[3,'stockBasketId']]]],[[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'t']],[3,'$orig']],[3,'id']],[[7],[3,'originalCurrTabId']]],[[7],[3,'showLazyTabs']]]])
Z(z[10])
Z(z[15])
Z(z[15])
Z(z[15])
Z(z[15])
Z(z[15])
Z(z[15])
Z(z[15])
Z(z[15])
Z(z[15])
Z(z[15])
Z(z[15])
Z(z[15])
Z(z[15])
Z([[7],[3,'chooseSymbolList']])
Z([3,'data-v-63ebbeda vue-ref-in-for'])
Z([[7],[3,'containerHeight']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^changeSubscribe']],[[4],[[5],[[4],[[5],[1,'subscribe']]]]]]]],[[4],[[5],[[5],[1,'^refresh']],[[4],[[5],[[4],[[5],[1,'refresh']]]]]]]],[[4],[[5],[[5],[1,'^top']],[[4],[[5],[[4],[[5],[1,'topStock']]]]]]]],[[4],[[5],[[5],[1,'^cancleTop']],[[4],[[5],[[4],[[5],[1,'cancleTop']]]]]]]],[[4],[[5],[[5],[1,'^bottom']],[[4],[[5],[[4],[[5],[1,'bottomStock']]]]]]]],[[4],[[5],[[5],[1,'^delete']],[[4],[[5],[[4],[[5],[1,'showDelStock']]]]]]]],[[4],[[5],[[5],[1,'^add']],[[4],[[5],[[4],[[5],[1,'showAddToGroup']]]]]]]],[[4],[[5],[[5],[1,'^listScroll']],[[4],[[5],[[4],[[5],[1,'onListScroll']]]]]]]],[[4],[[5],[[5],[1,'^shareStock']],[[4],[[5],[[4],[[5],[1,'mpShareStock']]]]]]]],[[4],[[5],[[5],[1,'^jumpStockDetail']],[[4],[[5],[[4],[[5],[1,'mpJumpStockDetail']]]]]]]],[[4],[[5],[[5],[1,'^sort']],[[4],[[5],[[4],[[5],[1,'handleSort']]]]]]]],[[4],[[5],[[5],[1,'^showPolicyModal']],[[4],[[5],[[4],[[5],[1,'showPrivacyPolicyModal']]]]]]]],[[4],[[5],[[5],[1,'^notifySwitchTab']],[[4],[[5],[[4],[[5],[1,'notifySwitchTab']]]]]]]]])
Z([[2,'+'],[1,'stocklist'],[[6],[[6],[[7],[3,'t']],[3,'$orig']],[3,'id']]])
Z([[6],[[6],[[7],[3,'t']],[3,'$orig']],[3,'id']])
Z([[2,'+'],[1,'stock-list-'],[[6],[[6],[[7],[3,'t']],[3,'$orig']],[3,'id']]])
Z([[7],[3,'isLoadingShow']])
Z([[6],[[6],[[7],[3,'t']],[3,'$orig']],[3,'key']])
Z([[7],[3,'mpChooseTopToHeaderBottom']])
Z([[7],[3,'protocolStatus']])
Z([[7],[3,'redpockets']])
Z([3,'augmented'])
Z([[7],[3,'showLazyJumpTabs']])
Z([[7],[3,'showPrivacyPolicyBar']])
Z([[2,'?:'],[[7],[3,'showPosition']],[[2,'-'],[[7],[3,'ii']],[1,1]],[[7],[3,'ii']]])
Z([[7],[3,'skin']])
Z([[6],[[7],[3,'t']],[3,'$orig']])
Z(z[13])
Z([[2,'+'],[1,'f72b5164-3-'],[[7],[3,'ii']]])
Z([[4],[[5],[1,'yy-activity-choose-recommend']]])
Z([3,'yy-activity-choose-recommend'])
Z([[6],[[7],[3,'t']],[3,'m0']])
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[7],[3,'chooseSymbolList']],[[2,'==='],[[6],[[6],[[7],[3,'t']],[3,'$orig']],[3,'id']],[1,'1']]],[[2,'==='],[[6],[[6],[[7],[3,'t']],[3,'$orig']],[3,'id']],[1,'3']]],[[2,'==='],[[6],[[6],[[7],[3,'t']],[3,'$orig']],[3,'id']],[1,'6']]])
Z(z[89])
Z(z[10])
Z([3,'scoped-ref'])
Z([[6],[[7],[3,'t']],[3,'m1']])
Z(z[73])
Z(z[68])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'t']],[3,'$orig']],[3,'id']],[[7],[3,'stockBasketId']]],[[7],[3,'showLazyTabs']]])
Z(z[10])
Z(z[15])
Z(z[15])
Z(z[15])
Z(z[15])
Z(z[15])
Z(z[15])
Z(z[69])
Z([[7],[3,'swiperHeight']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^changeSubscribe']],[[4],[[5],[[4],[[5],[1,'subscribe']]]]]]]],[[4],[[5],[[5],[1,'^refresh']],[[4],[[5],[[4],[[5],[1,'refresh']]]]]]]],[[4],[[5],[[5],[1,'^listScroll']],[[4],[[5],[[4],[[5],[1,'onListScroll']]]]]]]],[[4],[[5],[[5],[1,'^jumpStockDetail']],[[4],[[5],[[4],[[5],[1,'mpJumpStockDetail']]]]]]]],[[4],[[5],[[5],[1,'^showPolicyModal']],[[4],[[5],[[4],[[5],[1,'showPrivacyPolicyModal']]]]]]]],[[4],[[5],[[5],[1,'^notifySwitchTab']],[[4],[[5],[[4],[[5],[1,'notifySwitchTab']]]]]]]]])
Z(z[72])
Z(z[73])
Z(z[74])
Z(z[75])
Z(z[76])
Z(z[77])
Z(z[78])
Z(z[81])
Z(z[82])
Z(z[83])
Z(z[84])
Z(z[85])
Z(z[13])
Z([[2,'+'],[1,'f72b5164-4-'],[[7],[3,'ii']]])
Z(z[68])
Z([3,'all-empty-page data-v-63ebbeda'])
Z([1,true])
Z(z[32])
Z(z[10])
Z(z[40])
Z(z[125])
Z([3,'1'])
Z(z[68])
Z([3,'f72b5164-5'])
Z([3,'height-placeholder _div data-v-63ebbeda'])
Z([[7],[3,'showGroupPop']])
Z(z[10])
Z(z[15])
Z(z[15])
Z(z[15])
Z([3,'data-v-63ebbeda vue-ref'])
Z([[7],[3,'containStocksGroupId']])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^delStock']],[[4],[[5],[[4],[[5],[1,'delUserStock']]]]]]]],[[4],[[5],[[5],[1,'^moveStocks']],[[4],[[5],[[4],[[5],[1,'addToGroup']]]]]]]],[[4],[[5],[[5],[1,'^addGroup']],[[4],[[5],[[4],[[5],[1,'addGroup']]]]]]]]])
Z([3,'groupListPop'])
Z(z[13])
Z([3,'f72b5164-6'])
Z([3,'yy-activity-portal-choose-snackbar'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_46=true;
var x=['./pages/index/portfolio/mpPortfolio.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_46_1()
var l7N=_mz(z,'view',['class',0,'data-ref',1,'style',1],[],e,s,gg)
var e0N=_n('slot')
_rz(z,e0N,'name',3,e,s,gg)
_(l7N,e0N)
var bAO=_mz(z,'view',['class',4,'data-ref',1],[],e,s,gg)
var xCO=_n('slot')
_rz(z,xCO,'name',6,e,s,gg)
_(bAO,xCO)
var oBO=_v()
_(bAO,oBO)
if(_oz(z,7,e,s,gg)){oBO.wxVkey=1
var oDO=_n('view')
_rz(z,oDO,'class',8,e,s,gg)
var fEO=_mz(z,'mp-tabbar',['basketRedPoint',9,'bind:__l',1,'class',2,'pageShow',3,'tabs',4,'vueId',5],[],e,s,gg)
_(oDO,fEO)
var cFO=_mz(z,'view',['bindtap',15,'class',1,'data-event-opts',2],[],e,s,gg)
var hGO=_n('view')
_rz(z,hGO,'class',18,e,s,gg)
_(cFO,hGO)
_(oDO,cFO)
var oHO=_n('slot')
_rz(z,oHO,'name',19,e,s,gg)
_(oDO,oHO)
_(oBO,oDO)
}
var cIO=_n('slot')
_rz(z,cIO,'name',20,e,s,gg)
_(bAO,cIO)
oBO.wxXCkey=1
oBO.wxXCkey=3
_(l7N,bAO)
var a8N=_v()
_(l7N,a8N)
if(_oz(z,21,e,s,gg)){a8N.wxVkey=1
var oJO=_mz(z,'swiper',['bindanimationfinish',22,'bindchange',1,'bindtouchstart',2,'bindtransition',3,'class',4,'current',5,'data-event-opts',6,'duration',7,'nextMargin',8,'previousMargin',9,'style',10],[],e,s,gg)
var lKO=_v()
_(oJO,lKO)
var aLO=function(eNO,tMO,bOO,gg){
var xQO=_mz(z,'swiper-item',['bindtouchend',37,'bindtouchmove',1,'bindtouchstart',2,'class',3,'data-first',4,'data-last',5],[],eNO,tMO,gg)
var oRO=_v()
_(xQO,oRO)
if(_oz(z,43,eNO,tMO,gg)){oRO.wxVkey=1
var fSO=_mz(z,'st-status',['bind:__l',44,'bind:handleError',1,'class',2,'data-event-opts',3,'type',4,'vueId',5],[],eNO,tMO,gg)
_(oRO,fSO)
}
var cTO=_n('view')
_rz(z,cTO,'class',50,eNO,tMO,gg)
var hUO=_v()
_(cTO,hUO)
if(_oz(z,51,eNO,tMO,gg)){hUO.wxVkey=1
var oXO=_n('slot')
_rz(z,oXO,'name',52,eNO,tMO,gg)
_(hUO,oXO)
}
var oVO=_v()
_(cTO,oVO)
if(_oz(z,53,eNO,tMO,gg)){oVO.wxVkey=1
var lYO=_mz(z,'stock-list',['bind:__l',54,'bind:add',1,'bind:bottom',2,'bind:cancleTop',3,'bind:changeSubscribe',4,'bind:delete',5,'bind:jumpStockDetail',6,'bind:listScroll',7,'bind:notifySwitchTab',8,'bind:refresh',9,'bind:shareStock',10,'bind:showPolicyModal',11,'bind:sort',12,'bind:top',13,'chooseSymbolList',14,'class',15,'containerHeight',16,'data-event-opts',17,'data-ref',18,'grpip',19,'id',20,'isLoadingShow',21,'market',22,'mpChooseTopToHeaderBottom',23,'protocolStatus',24,'redpockets',25,'scopedSlotsCompiler',26,'showLazyJumpTabs',27,'showPrivacyPolicyBar',28,'sildeIndex',29,'skin',30,'tab',31,'tabs',32,'vueId',33,'vueSlots',34],[],eNO,tMO,gg)
var aZO=_n('view')
_rz(z,aZO,'slot',89,eNO,tMO,gg)
var t1O=_v()
_(aZO,t1O)
if(_oz(z,90,eNO,tMO,gg)){t1O.wxVkey=1
var e2O=_v()
_(t1O,e2O)
if(_oz(z,91,eNO,tMO,gg)){e2O.wxVkey=1
var b3O=_n('slot')
_rz(z,b3O,'name',92,eNO,tMO,gg)
_(e2O,b3O)
var o4O=_mz(z,'scoped-slots-yy-activity-choose-recommend',['bind:__l',93,'class',1,'isCurrent',2,'realId',3,'scodeList',4],[],eNO,tMO,gg)
_(e2O,o4O)
}
e2O.wxXCkey=1
e2O.wxXCkey=3
}
t1O.wxXCkey=1
t1O.wxXCkey=3
_(lYO,aZO)
_(oVO,lYO)
}
var cWO=_v()
_(cTO,cWO)
if(_oz(z,98,eNO,tMO,gg)){cWO.wxVkey=1
var x5O=_mz(z,'stock-basket-list',['bind:__l',99,'bind:changeSubscribe',1,'bind:jumpStockDetail',2,'bind:listScroll',3,'bind:notifySwitchTab',4,'bind:refresh',5,'bind:showPolicyModal',6,'class',7,'containerHeight',8,'data-event-opts',9,'data-ref',10,'grpip',11,'id',12,'isLoadingShow',13,'market',14,'mpChooseTopToHeaderBottom',15,'protocolStatus',16,'showLazyJumpTabs',17,'showPrivacyPolicyBar',18,'sildeIndex',19,'skin',20,'tab',21,'tabs',22,'vueId',23],[],eNO,tMO,gg)
_(cWO,x5O)
}
hUO.wxXCkey=1
oVO.wxXCkey=1
oVO.wxXCkey=3
cWO.wxXCkey=1
cWO.wxXCkey=3
_(xQO,cTO)
oRO.wxXCkey=1
oRO.wxXCkey=3
_(bOO,xQO)
return bOO
}
lKO.wxXCkey=4
_2z(z,35,aLO,e,s,gg,lKO,'t','ii','id')
_(a8N,oJO)
}
else{a8N.wxVkey=2
var o6O=_v()
_(a8N,o6O)
if(_oz(z,123,e,s,gg)){o6O.wxVkey=1
var f7O=_mz(z,'scroll-view',['class',124,'scrollY',1,'style',2],[],e,s,gg)
var c8O=_mz(z,'choose-recommend',['bind:__l',127,'class',1,'isCurrent',2,'realId',3,'scodeList',4,'vueId',5],[],e,s,gg)
_(f7O,c8O)
var h9O=_n('view')
_rz(z,h9O,'class',133,e,s,gg)
_(f7O,h9O)
_(o6O,f7O)
}
o6O.wxXCkey=1
o6O.wxXCkey=3
}
var t9N=_v()
_(l7N,t9N)
if(_oz(z,134,e,s,gg)){t9N.wxVkey=1
var o0O=_mz(z,'group-pop',['bind:__l',135,'bind:addGroup',1,'bind:delStock',2,'bind:moveStocks',3,'class',4,'containStocksGroupId',5,'data-event-opts',6,'data-ref',7,'groups',8,'vueId',9],[],e,s,gg)
_(t9N,o0O)
}
var cAP=_n('slot')
_rz(z,cAP,'name',145,e,s,gg)
_(l7N,cAP)
a8N.wxXCkey=1
a8N.wxXCkey=3
a8N.wxXCkey=3
t9N.wxXCkey=1
t9N.wxXCkey=3
_(r,l7N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/portfolio/mpPortfolio.wxml'] = [$gwx_XC_46, './pages/index/portfolio/mpPortfolio.wxml'];else __wxAppCode__['pages/index/portfolio/mpPortfolio.wxml'] = $gwx_XC_46( './pages/index/portfolio/mpPortfolio.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/index/portfolio/mpPortfolio.wxss'] = setCssToHead([".",[1],"layout.",[1],"data-v-5b6e17c2{display:flex}\n.",[1],"layout-align-center-center.",[1],"data-v-5b6e17c2,.",[1],"layout-align-start-center.",[1],"data-v-5b6e17c2{align-items:center;justify-content:center}\n.",[1],"layout-align-start-center.",[1],"data-v-5b6e17c2{justify-content:flex-start}\n.",[1],"layout-align-space-between.",[1],"data-v-5b6e17c2{justify-content:space-between}\n.",[1],"layout-align-start.",[1],"data-v-5b6e17c2{justify-content:flex-start}\n.",[1],"flex-1.",[1],"data-v-5b6e17c2{flex:1}\n.",[1],"align-r.",[1],"data-v-5b6e17c2{text-align:right}\n.",[1],"slide-header.",[1],"data-v-5b6e17c2{background-color:var(--fill-2);border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin}\n.",[1],"slide-header .",[1],"tabbar-container.",[1],"data-v-5b6e17c2{align-items:center;display:flex;padding-right:3.2vmin}\n.",[1],"slide-header .",[1],"options.",[1],"data-v-5b6e17c2{background:linear-gradient(90deg,hsla(0,0%,100%,0),#fff 30%,#fff);height:9.6vmin;padding-left:.8vmin;position:relative;width:7.733vmin}\n.",[1],"slide-header .",[1],"options .",[1],"optionsbtn.",[1],"data-v-5b6e17c2{background-image:url(https://st.gtimg.com/design/1660e23c3c48f9dc9a6eb7b00d3f0b86.png);background-position:100%;background-repeat:no-repeat;background-size:100%;height:4.267vmin;position:absolute;right:0;top:50%;transform:translateY(-50%);width:4.267vmin}\n@media (-webkit-min-device-pixel-ratio:2),(min-device-pixel-ratio:2){.",[1],"slide-header .",[1],"options .",[1],"optionsbtn.",[1],"data-v-5b6e17c2{height:64px}\n}@media (-webkit-min-device-pixel-ratio:3),(min-device-pixel-ratio:3){.",[1],"slide-header .",[1],"options .",[1],"optionsbtn.",[1],"data-v-5b6e17c2{height:60px}\n}.",[1],"slide-header .",[1],"options.",[1],"android .",[1],"optionsbtn.",[1],"data-v-5b6e17c2{height:7.733vmin}\n.",[1],"slide-header .",[1],"options.",[1],"black.",[1],"data-v-5b6e17c2{background:linear-gradient(90deg,rgba(18,22,31,0),#12161f 30%,#12161f)}\n.",[1],"slide-header .",[1],"options.",[1],"black .",[1],"optionsbtn.",[1],"data-v-5b6e17c2{background-image:url(https://st.gtimg.com/design/2961ed915b27ab3144f8ff8f49faf277.png)}\n.",[1],"slide-header .",[1],"tabbar-mp.",[1],"data-v-5b6e17c2{align-items:center;display:flex;flex-direction:row;flex-wrap:nowrap;white-space:nowrap}\n.",[1],"slide-header .",[1],"tabbar-nopadding.",[1],"data-v-5b6e17c2{padding-bottom:0!important}\n.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-5b6e17c2{flex:1;overflow:auto;padding-bottom:1.067vmin;position:relative}\n.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-5b6e17c2 .",[1],"tabbar-scroll-wrapper{overflow:hidden;overflow-x:auto}\n.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-5b6e17c2 .",[1],"tabbar-scroll-wrapper::-webkit-scrollbar{display:none}\n.",[1],"slide-header .",[1],"tabbar .",[1],"cont.",[1],"data-v-5b6e17c2,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-5b6e17c2 .",[1],"cont{flex:none;padding:0 2.667vmin}\n.",[1],"slide-header .",[1],"tabbar .",[1],"cont.",[1],"data-v-5b6e17c2:first-child,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-5b6e17c2 .",[1],"cont:first-child{padding-left:4vmin}\n.",[1],"slide-header .",[1],"tabbar .",[1],"tab.",[1],"data-v-5b6e17c2,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-5b6e17c2 .",[1],"tab{color:var(--color-midgray-1);flex:none;font-size:4vmin;min-width:5.333vmin;padding-bottom:2.8vmin;padding-top:2.8vmin;text-align:center}\n.",[1],"slide-header .",[1],"tabbar .",[1],"tab.",[1],"selected.",[1],"data-v-5b6e17c2,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-5b6e17c2 .",[1],"tab.",[1],"selected{color:var(--text-color-1);font-weight:500;position:relative}\n.",[1],"slide-header .",[1],"tabbar .",[1],"tab.",[1],"selected.",[1],"data-v-5b6e17c2:after,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-5b6e17c2 .",[1],"tab.",[1],"selected:after{background-color:var(--color-primary-1);border-radius:.533vmin;bottom:.8vmin;box-sizing:border-box;content:\x22\x22;height:.8vmin;left:50%;position:absolute;transform:translateX(-50%);width:3.2vmin}\n.",[1],"slide-header .",[1],"tabbar .",[1],"tab.",[1],"data-v-5b6e17c2{display:inline-flex}\n.",[1],"slide-header .",[1],"adv-banner.",[1],"data-v-5b6e17c2{background:var(--fill-1)}\n.",[1],"stock-code-wrapper.",[1],"data-v-5b6e17c2{align-items:flex-start;display:flex}\n.",[1],"content-wrapper .",[1],"rcmd-cards.",[1],"data-v-5b6e17c2{bottom:0;left:0;position:absolute;right:0}\n.",[1],"content-wrapper .",[1],"empty-tip.",[1],"data-v-5b6e17c2{height:40vmin}\n.",[1],"content-wrapper .",[1],"empty-tip.",[1],"data-v-5b6e17c2 .",[1],"text{color:#6c7eb3!important}\n.",[1],"hk-message.",[1],"data-v-5b6e17c2{color:var(--text-color-5);font-size:2.933vmin;height:8.8vmin;line-height:8.8vmin;padding:0 4vmin}\n.",[1],"empty-page.",[1],"data-v-5b6e17c2{border-bottom-left-radius:2.133vmin;border-bottom-right-radius:2.133vmin;padding:6.4vmin 0;text-align:center}\n.",[1],"empty-page.",[1],"wzq.",[1],"data-v-5b6e17c2 .",[1],"text{color:#a7b0c4}\n.",[1],"empty-page.",[1],"data-v-5b6e17c2 .",[1],"container{background-color:initial!important;flex:none;height:26.667vmin}\n.",[1],"empty-page.",[1],"data-v-5b6e17c2 .",[1],"text{color:var(--color-midgray-2);font-size:3.733vmin;line-height:5.333vmin}\n.",[1],"empty-page .",[1],"add-stock-btn.",[1],"data-v-5b6e17c2{background-color:var(--color-red);border-radius:1.067vmin;color:var(--color-white);display:inline-flex;font-size:3.2vmin;height:7.467vmin;line-height:7.467vmin;margin:5.333vmin auto 0;padding:0 2.133vmin}\n.",[1],"empty-page .",[1],"add-stock-btn .",[1],"icon-add-bold.",[1],"data-v-5b6e17c2{background:url(https://st.gtimg.com/design/e784449d96c8862608ec39a32ad696be.png);background-size:100% 100%;height:3.2vmin;margin-right:.533vmin;position:relative;width:3.2vmin}\n.",[1],"empty-page .",[1],"hot-search.",[1],"data-v-5b6e17c2{color:var(--color-midgray-2);font-size:3.733vmin}\n.",[1],"empty-page .",[1],"icon-tencent.",[1],"data-v-5b6e17c2{bottom:4vmin;color:var(--border-heavy);font-size:3.467vmin;left:0;margin:0 auto;position:absolute;width:100%}\n.",[1],"empty-page .",[1],"ico-arrow.",[1],"data-v-5b6e17c2{border-color:var(--color-lightgray-2);border-bottom-color:transparent;border-style:dashed dashed dashed solid;border-top-color:transparent;border-width:.667vmin 0 .667vmin .667vmin;font-size:0;line-height:0;margin-left:1.067vmin;position:relative;top:.267vmin}\n.",[1],"slide-header-placeholder.",[1],"data-v-5b6e17c2{background-color:var(--fill-2);border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin;height:11.733vmin}\n.",[1],"slide-header.",[1],"hidden.",[1],"data-v-5b6e17c2{visibility:hidden}\n.",[1],"stock-scroll-list.",[1],"data-v-5b6e17c2{box-sizing:border-box}\n.",[1],"stock-scroll-list .",[1],"scroll-view-content.",[1],"data-v-5b6e17c2{min-height:100%;position:relative}\n.",[1],"mp-list-placeholder.",[1],"data-v-5b6e17c2{height:25.333vmin}\n.",[1],"mp-list-placeholder.",[1],"showPrivacyPolicyBar.",[1],"data-v-5b6e17c2{height:33.867vmin}\n.",[1],"black.",[1],"content-wrapper .",[1],"long-press-placeholder.",[1],"data-v-5b6e17c2{background-color:#000}\n.",[1],"loading-dots.",[1],"data-v-5b6e17c2{background:var(--fill-2);box-sizing:border-box;display:flex;height:17.067vmin;justify-content:center;padding-top:6.4vmin}\n.",[1],"loading-dots .",[1],"dot.",[1],"data-v-5b6e17c2{background:#afafb3;border-radius:50%;height:1.867vmin;margin:0 .8vmin;width:1.867vmin}\n.",[1],"stock-item.",[1],"data-v-5b6e17c2{cursor:pointer;position:relative}\n.",[1],"stock-item .",[1],"bg-trans.",[1],"data-v-5b6e17c2{animation:bg-transition-data-v-5b6e17c2 1s ease-in-out;bottom:0;left:0;position:absolute;right:0;top:0;z-index:1}\n.",[1],"item-wrap.",[1],"data-v-5b6e17c2{align-items:center;box-sizing:border-box;display:flex;height:100%;justify-content:space-between;padding:3.067vmin 3.2vmin;position:relative;transform:translateX(0)}\n.",[1],"item-wrap.",[1],"star.",[1],"data-v-5b6e17c2{background-color:rgba(245,246,250,.4)}\n.",[1],"item-wrap.",[1],"star.",[1],"last-star.",[1],"data-v-5b6e17c2{border-bottom:.133vmin solid var(--border-light)}\n.",[1],"item-wrap .",[1],"column.",[1],"data-v-5b6e17c2{z-index:3}\n.",[1],"item-wrap .",[1],"stock-info.",[1],"data-v-5b6e17c2{max-width:34.667vmin}\n.",[1],"item-wrap .",[1],"stock-info-name.",[1],"data-v-5b6e17c2{font-size:4.267vmin;font-weight:400;line-height:5.867vmin}\n.",[1],"item-wrap .",[1],"stock-info-name.",[1],"ellipsis-text.",[1],"data-v-5b6e17c2{white-space:nowrap}\n.",[1],"item-wrap .",[1],"stock-info-name.",[1],"small.",[1],"data-v-5b6e17c2{font-size:3.2vmin}\n.",[1],"item-wrap .",[1],"stock-info-scode.",[1],"data-v-5b6e17c2{align-items:center;display:flex;font-size:3.2vmin;font-weight:400;justify-content:flex-start;line-height:4vmin;padding-top:1.067vmin}\n.",[1],"item-wrap .",[1],"stock-info-scode .",[1],"market-icon.",[1],"data-v-5b6e17c2{margin-right:1.067vmin;min-width:4vmin}\n.",[1],"item-wrap .",[1],"stock-info .",[1],"delay.",[1],"data-v-5b6e17c2{color:var(--color-lightgray-1);height:2.933vmin;margin-left:.533vmin;width:2.933vmin}\n.",[1],"item-wrap .",[1],"stock-price-block.",[1],"data-v-5b6e17c2{align-items:flex-end;display:flex;flex-direction:column;width:24vmin}\n.",[1],"item-wrap .",[1],"stock-price.",[1],"data-v-5b6e17c2{font-size:4.267vmin;font-weight:400;line-height:5.867vmin;margin-bottom:1.067vmin}\n.",[1],"item-wrap .",[1],"stock-rise-info.",[1],"data-v-5b6e17c2{font-size:3.733vmin;font-weight:400;line-height:4vmin}\n.",[1],"item-wrap .",[1],"stock-unusable.",[1],"data-v-5b6e17c2{color:var(--color-lightgray-2);font-size:3.2vmin;z-index:2}\n.",[1],"item-wrap .",[1],"stock-code.",[1],"data-v-5b6e17c2{font-size:3.2vmin;line-height:3.867vmin}\n.",[1],"item-wrap .",[1],"stock-code-wrapper.",[1],"data-v-5b6e17c2{align-items:center;display:flex}\n.",[1],"bg-gradient-animate.",[1],"data-v-5b6e17c2{animation:opacity-change-data-v-5b6e17c2 1.2s ease-in-out;bottom:0;left:0;opacity:0;position:absolute;right:0;top:0;z-index:1}\n.",[1],"animate-rise.",[1],"data-v-5b6e17c2{background:rgba(230,53,53,.04)!important}\n.",[1],"animate-drop.",[1],"data-v-5b6e17c2{background:rgba(28,170,60,.04)!important}\n.",[1],"black.",[1],"animate-rise.",[1],"data-v-5b6e17c2{background:linear-gradient(90deg,#12161f 30%,#26171b)!important}\n.",[1],"black.",[1],"animate-drop.",[1],"data-v-5b6e17c2{background:linear-gradient(90deg,#12161f 30%,#163b25)!important}\n@keyframes opacity-change-data-v-5b6e17c2{0%{opacity:0}\n50%{opacity:1}\n100%{opacity:0}\n}.",[1],"new-market-icon.",[1],"data-v-5b6e17c2{margin-right:1.067vmin}\n.",[1],"market-icon-img.",[1],"data-v-5b6e17c2{display:block;height:2.667vmin;width:3.733vmin}\n.",[1],"stock-info-name.",[1],"data-v-5b6e17c2{display:block;overflow:hidden;text-align:left;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"stock-info-name .",[1],"yy-activity-wave-redbag.",[1],"data-v-5b6e17c2,.",[1],"stock-info-name.",[1],"data-v-5b6e17c2 .",[1],"redbag{display:inline-block;margin-left:1.067vmin;position:relative;top:.4vmin}\n.",[1],"stock-info-name.",[1],"data-v-5b6e17c2 .",[1],"yy-redpocket-choose{display:inline-block}\n.",[1],"bg-rise.",[1],"data-v-5b6e17c2{color:var(--color-rise)}\n.",[1],"bg-drop.",[1],"data-v-5b6e17c2{color:var(--color-drop)}\n.",[1],"bg-peace.",[1],"data-v-5b6e17c2,.",[1],"bg-stop.",[1],"data-v-5b6e17c2{color:var(--color-equal)}\n.",[1],"text-gray.",[1],"data-v-5b6e17c2{color:var(--text-color-4)}\n.",[1],"text-black.",[1],"data-v-5b6e17c2{color:var(--text-color-1)}\n[data-rise-drop-mode\x3dgreen-up-red-down] .",[1],"animate-rise.",[1],"data-v-5b6e17c2{background:linear-gradient(90deg,#fff 30%,#dbf4e3)!important}\n[data-rise-drop-mode\x3dgreen-up-red-down] .",[1],"animate-drop.",[1],"data-v-5b6e17c2{background:linear-gradient(90deg,#fff 30%,#ffe9eb)!important}\n.",[1],"long-press-placeholder.",[1],"data-v-5b6e17c2{background-color:#e9ebf0;bottom:0;left:0;opacity:0;position:absolute;right:0;top:0;transition:all .6s ease-in-out;z-index:1}\n.",[1],"long-press .",[1],"long-press-placeholder.",[1],"data-v-5b6e17c2,.",[1],"press .",[1],"long-press-placeholder.",[1],"data-v-5b6e17c2{opacity:1}\n@keyframes bg-transition-data-v-5b6e17c2{from{background:#f8f9fa}\nto{background:#fff}\n}.",[1],"bg-trans.",[1],"data-v-5b6e17c2{animation:bg-transition-data-v-5b6e17c2 1s ease-in-out;bottom:0;left:0;position:absolute;right:0;top:0;z-index:1}\n.",[1],"item-chart-wrapper.",[1],"data-v-5b6e17c2{align-items:center;display:flex}\n.",[1],"pop-action.",[1],"data-v-5b6e17c2,.",[1],"stock-chart-price.",[1],"data-v-5b6e17c2{display:flex;flex-direction:row}\n.",[1],"pop-action.",[1],"data-v-5b6e17c2{background-color:#12161f;border-radius:2.133vmin;color:#fff;font-size:3.467vmin;height:8.533vmin;left:10.667vmin;line-height:8.533vmin;position:absolute;top:-5.867vmin;width:fit-content;z-index:15}\n.",[1],"pop-action .",[1],"arrow-btm.",[1],"data-v-5b6e17c2{background-image:url(https://st.gtimg.com/design/f0b2b2b11a21f3a4bd50b82950bf82ed.png);background-position:0 0;background-repeat:no-repeat;background-size:100%;bottom:-1.867vmin;height:1.867vmin;position:absolute;right:35%;width:4.533vmin}\n.",[1],"pop-action .",[1],"block.",[1],"data-v-5b6e17c2,.",[1],"pop-action wx-span.",[1],"data-v-5b6e17c2{box-sizing:border-box;padding-left:4.267vmin;text-align:center}\n.",[1],"pop-action .",[1],"block.",[1],"data-v-5b6e17c2:last-child,.",[1],"pop-action wx-span.",[1],"data-v-5b6e17c2:last-child{border-right:none;padding-right:4.267vmin}\n.",[1],"pop-action.",[1],"reverse.",[1],"data-v-5b6e17c2{top:12vmin}\n.",[1],"pop-action.",[1],"reverse .",[1],"arrow-btm.",[1],"data-v-5b6e17c2{bottom:0;top:-1.867vmin;transform:rotate(180deg)}\n.",[1],"portfolio-mask.",[1],"data-v-5b6e17c2{background:linear-gradient(180deg,hsla(0,0%,100%,0),#fff);bottom:0;height:36.267vmin;left:0;position:fixed;width:100%}\n.",[1],"add-stock-tail-border.",[1],"data-v-5b6e17c2{background-color:var(--fill-2);border-bottom-left-radius:2.133vmin;border-bottom-right-radius:2.133vmin}\n.",[1],"sortable-captions.",[1],"data-v-5b6e17c2{align-items:center;background-color:var(--fill-2);display:flex;justify-content:space-between}\n.",[1],"sortable-captions .",[1],"stock-title.",[1],"data-v-5b6e17c2{color:var(--text-color-4);font-size:3.2vmin;line-height:4.533vmin;padding-left:3.2vmin}\n.",[1],"dynamic-height-wrapper.",[1],"data-v-5b6e17c2{overflow:hidden;transform:translateZ(0)}\n.",[1],"dynamic-height-wrapper.",[1],"with-radius.",[1],"data-v-5b6e17c2{border-bottom-left-radius:2.133vmin;border-bottom-right-radius:2.133vmin}\n.",[1],"scroll-content.",[1],"data-v-5b6e17c2{background-color:var(--fill-2)}\n.",[1],"scroll-content.",[1],"with-radius.",[1],"data-v-5b6e17c2{border-bottom-left-radius:2.133vmin;border-bottom-right-radius:2.133vmin;overflow:hidden}\n.",[1],"dynamic-height-fix-placeholder.",[1],"data-v-5b6e17c2{height:.133vmin}\n.",[1],"dynamic-height-fix-placeholder.",[1],"show-bar.",[1],"data-v-5b6e17c2{height:10.667vmin}\n.",[1],"basket-control-bar.",[1],"data-v-5b6e17c2{align-items:center;background-color:var(--fill-2);display:flex;justify-content:space-between;padding:2.133vmin 3.2vmin}\n.",[1],"basket-control-bar .",[1],"left-text.",[1],"data-v-5b6e17c2{color:#7a8499;font-size:3.2vmin;height:4.533vmin;line-height:4.533vmin}\n.",[1],"basket-control-bar .",[1],"select-btn.",[1],"data-v-5b6e17c2{align-items:center;color:var(--color-midgray-1);display:flex;font-size:3.2vmin;font-weight:400;font-weight:500;line-height:4.48vmin;position:relative}\n.",[1],"basket-control-bar .",[1],"select-btn .",[1],"fake-btn.",[1],"data-v-5b6e17c2{background-color:initial;height:8vmin;left:-3.333vmin;position:absolute;top:-2vmin;width:14.667vmin}\n.",[1],"basket-control-bar .",[1],"select-btn .",[1],"select-text.",[1],"data-v-5b6e17c2{margin-right:1.067vmin}\n.",[1],"basket-control-bar .",[1],"select-btn .",[1],"btn-arrow.",[1],"data-v-5b6e17c2{height:1.6vmin;transform:rotate(90deg);width:1.067vmin}\n.",[1],"basket-control-bar .",[1],"select-btn .",[1],"triangle-up.",[1],"data-v-5b6e17c2{height:2.133vmin;position:absolute;right:2.667vmin;top:5.067vmin;width:4.267vmin;z-index:1000}\n.",[1],"basket-control-bar .",[1],"select-btn .",[1],"select-plate.",[1],"data-v-5b6e17c2{background-color:var(--fill-2);border:.133vmin solid #e9ebf0;border-radius:1.067vmin;box-shadow:0 -.667vmin 2.133vmin rgba(0,0,0,.1);color:var(--color-heavygray);font-size:3.2vmin;height:auto;line-height:4.533vmin;margin:0;overflow:scroll;padding:0 3.2vmin;position:absolute;right:0;text-align:center;top:6.8vmin;width:20.533vmin;z-index:999}\n.",[1],"basket-control-bar .",[1],"select-btn .",[1],"select-plate.",[1],"small-height.",[1],"data-v-5b6e17c2{height:49.067vmin}\n.",[1],"basket-control-bar .",[1],"select-btn .",[1],"select-plate.",[1],"mini-height.",[1],"data-v-5b6e17c2{height:29.333vmin}\n.",[1],"basket-control-bar .",[1],"select-btn .",[1],"select-plate.",[1],"mid-height.",[1],"data-v-5b6e17c2{height:80vmin}\n.",[1],"basket-control-bar .",[1],"select-btn .",[1],"select-plate .",[1],"select-plate-item.",[1],"data-v-5b6e17c2{border-bottom:.133vmin solid var(--border-light);display:block;font-weight:400;padding:3.6vmin 0;width:100%}\n.",[1],"basket-control-bar .",[1],"select-btn .",[1],"select-plate .",[1],"select-plate-item.",[1],"data-v-5b6e17c2:last-child{border-bottom:0}\n.",[1],"basket-control-bar .",[1],"select-btn .",[1],"select-plate .",[1],"select-plate-item.",[1],"active-item.",[1],"data-v-5b6e17c2{color:var(--color-red);font-weight:500!important}\n.",[1],"logo.",[1],"data-v-5b6e17c2{bottom:15.2vmin;height:4.8vmin;left:0;margin:0 auto;position:absolute;right:0;width:24.267vmin;z-index:-1}\n.",[1],"logo.",[1],"show-bar.",[1],"data-v-5b6e17c2{bottom:25.333vmin}\n.",[1],"logo.",[1],"show-privacy.",[1],"data-v-5b6e17c2{margin-bottom:8.533vmin}\n.",[1],"layout.",[1],"data-v-63ebbeda{display:flex}\n.",[1],"layout-align-center-center.",[1],"data-v-63ebbeda,.",[1],"layout-align-start-center.",[1],"data-v-63ebbeda{align-items:center;justify-content:center}\n.",[1],"layout-align-start-center.",[1],"data-v-63ebbeda{justify-content:flex-start}\n.",[1],"layout-align-space-between.",[1],"data-v-63ebbeda{justify-content:space-between}\n.",[1],"layout-align-start.",[1],"data-v-63ebbeda{justify-content:flex-start}\n.",[1],"flex-1.",[1],"data-v-63ebbeda{flex:1}\n.",[1],"align-r.",[1],"data-v-63ebbeda{text-align:right}\n.",[1],"slide-header.",[1],"data-v-63ebbeda{background-color:var(--fill-2);border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin}\n.",[1],"slide-header .",[1],"tabbar-container.",[1],"data-v-63ebbeda{align-items:center;display:flex;padding-right:3.2vmin}\n.",[1],"slide-header .",[1],"options.",[1],"data-v-63ebbeda{background:linear-gradient(90deg,hsla(0,0%,100%,0),#fff 30%,#fff);height:9.6vmin;padding-left:.8vmin;position:relative;width:7.733vmin}\n.",[1],"slide-header .",[1],"options .",[1],"optionsbtn.",[1],"data-v-63ebbeda{background-image:url(https://st.gtimg.com/design/1660e23c3c48f9dc9a6eb7b00d3f0b86.png);background-position:100%;background-repeat:no-repeat;background-size:100%;height:4.267vmin;position:absolute;right:0;top:50%;transform:translateY(-50%);width:4.267vmin}\n@media (-webkit-min-device-pixel-ratio:2),(min-device-pixel-ratio:2){.",[1],"slide-header .",[1],"options .",[1],"optionsbtn.",[1],"data-v-63ebbeda{height:64px}\n}@media (-webkit-min-device-pixel-ratio:3),(min-device-pixel-ratio:3){.",[1],"slide-header .",[1],"options .",[1],"optionsbtn.",[1],"data-v-63ebbeda{height:60px}\n}.",[1],"slide-header .",[1],"options.",[1],"android .",[1],"optionsbtn.",[1],"data-v-63ebbeda{height:7.733vmin}\n.",[1],"slide-header .",[1],"options.",[1],"black.",[1],"data-v-63ebbeda{background:linear-gradient(90deg,rgba(18,22,31,0),#12161f 30%,#12161f)}\n.",[1],"slide-header .",[1],"options.",[1],"black .",[1],"optionsbtn.",[1],"data-v-63ebbeda{background-image:url(https://st.gtimg.com/design/2961ed915b27ab3144f8ff8f49faf277.png)}\n.",[1],"slide-header .",[1],"tabbar-mp.",[1],"data-v-63ebbeda{align-items:center;display:flex;flex-direction:row;flex-wrap:nowrap;white-space:nowrap}\n.",[1],"slide-header .",[1],"tabbar-nopadding.",[1],"data-v-63ebbeda{padding-bottom:0!important}\n.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-63ebbeda{flex:1;overflow:auto;padding-bottom:1.067vmin;position:relative}\n.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-63ebbeda .",[1],"tabbar-scroll-wrapper{overflow:hidden;overflow-x:auto}\n.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-63ebbeda .",[1],"tabbar-scroll-wrapper::-webkit-scrollbar{display:none}\n.",[1],"slide-header .",[1],"tabbar .",[1],"cont.",[1],"data-v-63ebbeda,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-63ebbeda .",[1],"cont{flex:none;padding:0 2.667vmin}\n.",[1],"slide-header .",[1],"tabbar .",[1],"cont.",[1],"data-v-63ebbeda:first-child,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-63ebbeda .",[1],"cont:first-child{padding-left:4vmin}\n.",[1],"slide-header .",[1],"tabbar .",[1],"tab.",[1],"data-v-63ebbeda,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-63ebbeda .",[1],"tab{color:var(--color-midgray-1);flex:none;font-size:4vmin;min-width:5.333vmin;padding-bottom:2.8vmin;padding-top:2.8vmin;text-align:center}\n.",[1],"slide-header .",[1],"tabbar .",[1],"tab.",[1],"selected.",[1],"data-v-63ebbeda,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-63ebbeda .",[1],"tab.",[1],"selected{color:var(--text-color-1);font-weight:500;position:relative}\n.",[1],"slide-header .",[1],"tabbar .",[1],"tab.",[1],"selected.",[1],"data-v-63ebbeda:after,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-63ebbeda .",[1],"tab.",[1],"selected:after{background-color:var(--color-primary-1);border-radius:.533vmin;bottom:.8vmin;box-sizing:border-box;content:\x22\x22;height:.8vmin;left:50%;position:absolute;transform:translateX(-50%);width:3.2vmin}\n.",[1],"slide-header .",[1],"tabbar .",[1],"tab.",[1],"data-v-63ebbeda{display:inline-flex}\n.",[1],"slide-header .",[1],"adv-banner.",[1],"data-v-63ebbeda{background:var(--fill-1)}\n.",[1],"page-choose-index.",[1],"data-v-63ebbeda{background-image:linear-gradient(0deg,hsla(0,0%,100%,0) 29.01%,hsla(0,0%,100%,.6));background-position:0 0;background-repeat:no-repeat;background-size:100% 78.133vmin;box-sizing:border-box;color:var(--color-heavygray);padding:1.6vmin 3.2vmin 0}\n.",[1],"page-choose-index .",[1],"page-choose-title.",[1],"data-v-63ebbeda{color:var(--text-color-1);font-size:5.867vmin;font-weight:600;line-height:8.267vmin;margin-bottom:3.2vmin}\n.",[1],"page-choose-index .",[1],"sub-swiper.",[1],"data-v-63ebbeda{height:100%;width:100%}\n.",[1],"page-choose-index .",[1],"sub-swiper .",[1],"swiper-slide.",[1],"data-v-63ebbeda{height:100%}\n.",[1],"page-choose-index .",[1],"recommend-swiper .",[1],"swiper-slide-next.",[1],"data-v-63ebbeda{right:8vmin}\n.",[1],"page-choose-index .",[1],"recommend-swiper .",[1],"swiper-slide-prev.",[1],"data-v-63ebbeda{left:8vmin;z-index:9}\n.",[1],"page-choose-index .",[1],"recommend-swiper-slide.",[1],"data-v-63ebbeda{margin:4vmin auto auto;width:90%}\n.",[1],"page-choose-index .",[1],"holdplace-hidden.",[1],"data-v-63ebbeda{visibility:hidden}\n.",[1],"page-choose-index.",[1],"is-broker.",[1],"data-v-63ebbeda{background-image:none}\n.",[1],"page-choose-index .",[1],"swiper-content-container.",[1],"data-v-63ebbeda{overflow:hidden}\n.",[1],"all-empty-page .",[1],"height-placeholder.",[1],"data-v-63ebbeda{height:19.2vmin}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/index/portfolio/mpPortfolio.wxss:1:10921)",{path:"./pages/index/portfolio/mpPortfolio.wxss"});
}$gwx_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_47 || [];
function gz$gwx_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-ab27ff2e']],[1,'content-wrapper']],[[7],[3,'skin']]],[[2,'+'],[1,'abt-'],[[6],[[7],[3,'abtInfo']],[3,'UIVersion']]]]])
Z([[7],[3,'isStockList']])
Z([[2,'==='],[[6],[[7],[3,'abtInfo']],[3,'UIVersion']],[1,'Online']])
Z([3,'sortable-captions _div data-v-ab27ff2e'])
Z([3,'stock-title _div data-v-ab27ff2e'])
Z([3,'股票'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-ab27ff2e vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^sort']],[[4],[[5],[[4],[[5],[1,'mpHandleSort']]]]]]]]])
Z([3,'caption'])
Z([[7],[3,'mpSortCaptions']])
Z([3,'80b0ed60-1'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[8])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^sort']],[[4],[[5],[[4],[[5],[1,'mpHandleSort']]]]]]]],[[4],[[5],[[5],[1,'^afterSwitchMode']],[[4],[[5],[[4],[[5],[1,'afterSwitchMode']]]]]]]]])
Z([3,'captionBar'])
Z([3,'80b0ed60-2'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-ab27ff2e']],[1,'dynamic-height-wrapper']],[[2,'?:'],[[7],[3,'isNearCurrent']],[1,'with-radius'],[1,'']]]])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'background:'],[[2,'||'],[[7],[3,'computedBGColor']],[1,'transparent']]],[1,';']],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'||'],[[7],[3,'computedHeight']],[1,'auto']]],[1,';']]],[[2,'+'],[[2,'+'],[1,'overflow:'],[[2,'?:'],[[7],[3,'isNearCurrent']],[1,'hidden'],[1,'auto']]],[1,';']]])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z([3,'stock-scroll-list data-v-ab27ff2e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'refresherpulling']],[[4],[[5],[[4],[[5],[[5],[1,'mpStartPull']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'refresherrestore']],[[4],[[5],[[4],[[5],[[5],[1,'mpPullEnd']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'refresherrefresh']],[[4],[[5],[[4],[[5],[[5],[1,'mpPullRefresh']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'mpHandleOriginScroll']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[[5],[1,'handleScrollToLower']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[1,'stock-scroll-list-'],[[7],[3,'grpip']]])
Z([1,200])
Z([[7],[3,'refresherEnabled']])
Z([3,'100'])
Z([[7],[3,'mpTriggered']])
Z([1,true])
Z([[7],[3,'mpScrollStyle']])
Z([[2,'&&'],[[7],[3,'showItems']],[[7],[3,'renderList']]])
Z([3,'scroll-view-content _div data-v-ab27ff2e'])
Z([[2,'+'],[1,'scroll-view-content-'],[[7],[3,'grpip']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-ab27ff2e']],[1,'scroll-content']],[[2,'?:'],[[7],[3,'noStock']],[1,'with-radius'],[1,'']]]])
Z(z[1])
Z([3,'before-stock-list _div data-v-ab27ff2e'])
Z([3,'yy-portrait-index'])
Z([3,'index'])
Z([3,'stock'])
Z([[7],[3,'renderList']])
Z([3,'chooseSymbol'])
Z(z[7])
Z(z[7])
Z([3,'stock-item portfolio-stock-item _div data-v-ab27ff2e'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'jumpStockDetail']],[[4],[[5],[[7],[3,'index']]]]]]]]]]],[[4],[[5],[[5],[1,'longpress']],[[4],[[5],[[4],[[5],[[5],[1,'handleLongPressOpt']],[[4],[[5],[[5],[[5],[1,'longPress']],[[7],[3,'index']]],[1,'$event']]]]]]]]]]])
Z([[6],[[7],[3,'stock']],[3,'chooseSymbol']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-ab27ff2e']],[1,'item-wrap']],[[2,'?:'],[[6],[[7],[3,'stock']],[3,'star']],[1,'star'],[1,'']]],[[2,'?:'],[[6],[[7],[3,'stock']],[3,'lastStar']],[1,'last-star'],[1,'']]]])
Z([3,'press'])
Z([[6],[[7],[3,'stock']],[3,'animateClass']])
Z(z[7])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-ab27ff2e']],[[6],[[7],[3,'stock']],[3,'animateClass']]],[1,'bg-gradient-animate']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'animationend']],[[4],[[5],[[4],[[5],[[5],[1,'bgAnimaLeave']],[[4],[[5],[[7],[3,'index']]]]]]]]]]]])
Z([3,'long-press-placeholder _div data-v-ab27ff2e'])
Z([3,'stock-info column flex-1 _div data-v-ab27ff2e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'stock-info-name']],[1,'text-black']],[1,'_span']],[1,'data-v-ab27ff2e']],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'stock']],[3,'name']],[[2,'>'],[[6],[[6],[[7],[3,'stock']],[3,'name']],[3,'length']],[1,14]]],[1,'small'],[1,'']]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'||'],[[6],[[7],[3,'stock']],[3,'name']],[1,'--']]],[1,'']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'sildeIndex']],[1,0]],[[6],[[7],[3,'redpockets']],[3,'length']]])
Z(z[6])
Z(z[51])
Z([3,'data-v-ab27ff2e'])
Z([[6],[[7],[3,'stock']],[3,'name']])
Z([[7],[3,'redpockets']])
Z([[6],[[7],[3,'stock']],[3,'scode']])
Z([[6],[[7],[3,'stock']],[3,'type']])
Z([[2,'+'],[1,'80b0ed60-3-'],[[7],[3,'index']]])
Z([3,'stock-info-scode text-gray layout-align-start-center _span data-v-ab27ff2e'])
Z([[6],[[7],[3,'stock']],[3,'marketIcon']])
Z([3,'new-market-icon _div data-v-ab27ff2e'])
Z([3,'market-icon-img _img data-v-ab27ff2e'])
Z([[2,'+'],[[2,'+'],[1,'https://wzq.tenpay.com/resources/mp-files/portfolio/icon/'],[[6],[[7],[3,'stock']],[3,'marketIcon']]],[1,'.svg']])
Z([3,'block stock-code-wrapper data-v-ab27ff2e'])
Z([3,'stock-code _span data-v-ab27ff2e'])
Z([a,[[6],[[7],[3,'stock']],[3,'trimedCode']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'stock']],[3,'delay']],[1,1]],[[2,'||'],[[2,'>'],[[6],[[7],[3,'stock']],[3,'HK_INDEX']],[1,20]],[[2,'==='],[[6],[[7],[3,'stock']],[3,'HK_INDEX']],[1,undefined]]]])
Z([3,'icon icon-delay delay _img data-v-ab27ff2e'])
Z([3,'https://st.gtimg.com/design/d9bdf6eb6ce682f94ee4882d2c8c4622.png'])
Z([[2,'==='],[[6],[[7],[3,'stock']],[3,'usable']],[1,'1']])
Z([3,'stock-chart-price _div data-v-ab27ff2e'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showDelayComponent']],[[2,'!=='],[[6],[[7],[3,'stock']],[3,'riseDropVal']],[1,'退市']]],[[2,'!=='],[[6],[[7],[3,'stock']],[3,'riseDropVal']],[1,'待上市']]])
Z(z[6])
Z([[6],[[7],[3,'stock']],[3,'riseDropChartStyle']])
Z(z[51])
Z([3,'item-chart-wrapper column data-v-ab27ff2e'])
Z([[2,'!=='],[[6],[[7],[3,'abtInfo']],[3,'UIVersion']],[1,'Concise']])
Z([[2,'!=='],[[6],[[7],[3,'abtInfo']],[3,'UIVersion']],[1,'Online']])
Z([[6],[[7],[3,'tab']],[3,'id']])
Z([[2,'+'],[1,'80b0ed60-4-'],[[7],[3,'index']]])
Z(z[2])
Z([3,'stock-price-block column _div data-v-ab27ff2e'])
Z(z[7])
Z([3,'stock-price text-black align-r add-touch _div data-v-ab27ff2e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'||'],[[6],[[7],[3,'stock']],[3,'priceVal']],[1,'--']]],[1,'']]])
Z(z[7])
Z([3,'stock-rise align-r add-touch _div data-v-ab27ff2e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'stock-rise-info']],[1,'_div']],[1,'data-v-ab27ff2e']],[[6],[[7],[3,'stock']],[3,'riseDropStyle']]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'stock']],[3,'riseDropVal']]],[1,'']]])
Z([3,'price-rise-group _div data-v-ab27ff2e'])
Z(z[96])
Z([a,z[98][1]])
Z(z[7])
Z(z[100])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'stock-rise-info']],[1,'_div']],[1,'data-v-ab27ff2e']],[[6],[[7],[3,'stock']],[3,'riseDropStyle']]],[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'stock']],[3,'riseDropVal']],[3,'length']],[1,7]],[1,'small'],[1,'']]]])
Z([a,z[103][1]])
Z([3,'stock-unusable _div data-v-ab27ff2e'])
Z([3,'该行情仅自选股App可看'])
Z([[2,'==='],[[7],[3,'longPressIndex']],[[6],[[7],[3,'stock']],[3,'listIndex']]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'pop-action']],[1,'layout']],[1,'_div']],[1,'data-v-ab27ff2e']],[[4],[[5],[[2,'?:'],[[2,'||'],[[7],[3,'showReverse']],[[2,'==='],[[6],[[7],[3,'stock']],[3,'listIndex']],[1,0]]],[1,'reverse'],[1,'']]]]]])
Z([3,'arrow-btm data-v-ab27ff2e'])
Z(z[7])
Z(z[7])
Z([3,'block flex-1 _span data-v-ab27ff2e'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'touchstart']],[[4],[[5],[[4],[[5],[[5],[1,'e3']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchend']],[[4],[[5],[[4],[[5],[[5],[1,'e4']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[8],'stock',[[7],[3,'stock']]])
Z([3,'删除'])
Z([[2,'==='],[[6],[[7],[3,'stock']],[3,'star']],[1,1]])
Z(z[7])
Z(z[7])
Z([3,'block _span data-v-ab27ff2e'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'touchstart']],[[4],[[5],[[4],[[5],[[5],[1,'e5']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchend']],[[4],[[5],[[4],[[5],[[5],[1,'e6']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[121])
Z([3,'取消置顶'])
Z(z[7])
Z(z[7])
Z(z[119])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'touchstart']],[[4],[[5],[[4],[[5],[[5],[1,'e7']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchend']],[[4],[[5],[[4],[[5],[[5],[1,'e8']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[121])
Z([3,'置顶'])
Z(z[7])
Z(z[7])
Z(z[119])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'touchstart']],[[4],[[5],[[4],[[5],[[5],[1,'e9']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchend']],[[4],[[5],[[4],[[5],[[5],[1,'e10']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[121])
Z([3,'置底'])
Z(z[7])
Z(z[7])
Z(z[119])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'touchstart']],[[4],[[5],[[4],[[5],[[5],[1,'e11']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchend']],[[4],[[5],[[4],[[5],[[5],[1,'e12']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[121])
Z([3,'调整'])
Z(z[7])
Z(z[7])
Z(z[119])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'touchstart']],[[4],[[5],[[4],[[5],[[5],[1,'e13']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchend']],[[4],[[5],[[4],[[5],[[5],[1,'e14']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[121])
Z([3,'分组'])
Z([3,'share-button data-v-ab27ff2e'])
Z([[7],[3,'stockComment']])
Z(z[66])
Z([[6],[[7],[3,'stock']],[3,'priceVal']])
Z([[6],[[7],[3,'stock']],[3,'stock_type']])
Z(z[51])
Z([3,'defineShare'])
Z([[6],[[7],[3,'stock']],[3,'zde']])
Z([[6],[[7],[3,'stock']],[3,'zdf']])
Z([[7],[3,'stockZixuan']])
Z([3,'share'])
Z([3,'true'])
Z([3,'分享'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'noStock']]],[[2,'<'],[[7],[3,'renderCount']],[[7],[3,'len']]]])
Z([3,'loading-dots _div data-v-ab27ff2e'])
Z([3,'dot dot-1 _div data-v-ab27ff2e'])
Z([3,'dot dot-2 _div data-v-ab27ff2e'])
Z([3,'dot dot-3 _div data-v-ab27ff2e'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoadingShow']]],[[2,'||'],[[2,'&&'],[[2,'!=='],[[7],[3,'noStock']],[1,null]],[[7],[3,'noStock']]],[[2,'&&'],[[2,'!=='],[[7],[3,'protocolStatus']],[1,'']],[[2,'!=='],[[7],[3,'protocolStatus']],[1,'agree']]]]])
Z([3,'empty-wrap _div data-v-ab27ff2e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'empty-page']],[1,'_div']],[1,'data-v-ab27ff2e']],[[4],[[5],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'hqBridge']],[3,'ENV']],[1,'wzq']],[1,'wzq'],[1,'']]]]]])
Z(z[6])
Z(z[65])
Z([[7],[3,'skin']])
Z([[2,'?:'],[[7],[3,'isProtocolAgreed']],[1,'添加自选，随时帮你智能盯盘'],[1,'查看自选，随时帮您智能盯盘']])
Z([3,'80b0ed60-5'])
Z(z[7])
Z([3,'add-stock-btn layout layout-align-center-center _div data-v-ab27ff2e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e15']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'isProtocolAgreed']])
Z([3,'icon icon-add-bold _div data-v-ab27ff2e'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[7],[3,'isProtocolAgreed']],[1,'添加股票'],[1,'查看自选股票']]],[1,'']]])
Z([3,'yy-activity-choose-recommend'])
Z(z[6])
Z([3,'scoped-ref'])
Z([[7],[3,'isCurrent']])
Z([[7],[3,'showPrivacyPolicyBar']])
Z([3,'empty-privacy-placeholder _div data-v-ab27ff2e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'logo']],[1,'_img']],[1,'data-v-ab27ff2e']],[[2,'?:'],[[2,'!'],[[7],[3,'mpHideTitle']]],[1,'show-bar'],[1,'']]],[[2,'?:'],[[7],[3,'showPrivacyPolicyBar']],[1,'show-privacy'],[1,'']]]])
Z([3,'https://st.gtimg.com/design/114b3ab0b5052774e13de00c771146a1.png'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'noStock']]],[[2,'>='],[[7],[3,'renderCount']],[[7],[3,'len']]]])
Z([[2,'>'],[[7],[3,'hkstocklen']],[1,0]])
Z([3,'hk-message border-bottom-1px _div data-v-ab27ff2e'])
Z([[2,'+'],[[2,'+'],[1,'background:'],[[2,'||'],[[7],[3,'computedContentBGColor']],[1,'#ffffff']]],[1,';']])
Z([3,'应港交所要求基本行情需手动刷新'])
Z([[2,'>'],[[7],[3,'hkstocklen']],[1,20]])
Z([3,'_span data-v-ab27ff2e'])
Z([3,'，超出20只的港股延时15分钟'])
Z([3,'add-stock-tail-border _div data-v-ab27ff2e'])
Z(z[197])
Z(z[6])
Z(z[7])
Z(z[65])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'doSearch']]]]]]]]])
Z([3,'80b0ed60-6'])
Z(z[186])
Z(z[6])
Z(z[188])
Z(z[189])
Z(z[192])
Z(z[193])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'noStock']]],[[2,'!'],[[7],[3,'noStock']]]],[[2,'>='],[[7],[3,'renderCount']],[[7],[3,'len']]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'mp-list-placeholder']],[1,'_div']],[1,'data-v-ab27ff2e']],[[2,'?:'],[[7],[3,'showPrivacyPolicyBar']],[1,'showPrivacyPolicyBar'],[1,'']]]])
Z(z[215])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-ab27ff2e']],[1,'dynamic-height-fix-placeholder']],[[2,'?:'],[[7],[3,'mpHideTitle']],[1,''],[1,'show-bar']]]])
Z([3,'portfolio-mask _div data-v-ab27ff2e'])
Z([[2,'!'],[[2,'&&'],[[7],[3,'isNearCurrent']],[[7],[3,'showMask']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_47=true;
var x=['./pages/index/portfolio/mpPortfolioList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_47_1()
var lCP=_n('view')
_rz(z,lCP,'class',0,e,s,gg)
var aDP=_v()
_(lCP,aDP)
if(_oz(z,1,e,s,gg)){aDP.wxVkey=1
var tEP=_v()
_(aDP,tEP)
if(_oz(z,2,e,s,gg)){tEP.wxVkey=1
var eFP=_n('view')
_rz(z,eFP,'class',3,e,s,gg)
var bGP=_n('view')
_rz(z,bGP,'class',4,e,s,gg)
var oHP=_oz(z,5,e,s,gg)
_(bGP,oHP)
_(eFP,bGP)
var xIP=_mz(z,'caption',['bind:__l',6,'bind:sort',1,'class',2,'data-event-opts',3,'data-ref',4,'sortCaptions',5,'vueId',6],[],e,s,gg)
_(eFP,xIP)
_(tEP,eFP)
}
else{tEP.wxVkey=2
var oJP=_mz(z,'caption-bar',['bind:__l',13,'bind:afterSwitchMode',1,'bind:sort',2,'class',3,'data-event-opts',4,'data-ref',5,'vueId',6],[],e,s,gg)
_(tEP,oJP)
}
tEP.wxXCkey=1
tEP.wxXCkey=3
tEP.wxXCkey=3
}
var fKP=_mz(z,'view',['class',20,'style',1],[],e,s,gg)
var cLP=_mz(z,'scroll-view',['bindrefresherpulling',22,'bindrefresherrefresh',1,'bindrefresherrestore',2,'bindscroll',3,'bindscrolltolower',4,'class',5,'data-event-opts',6,'id',7,'lowerThreshold',8,'refresherEnabled',9,'refresherThreshold',10,'refresherTriggered',11,'scrollY',12,'style',13],[],e,s,gg)
var hMP=_v()
_(cLP,hMP)
if(_oz(z,36,e,s,gg)){hMP.wxVkey=1
var oNP=_mz(z,'view',['class',37,'id',1],[],e,s,gg)
var aRP=_n('view')
_rz(z,aRP,'class',39,e,s,gg)
var tSP=_v()
_(aRP,tSP)
if(_oz(z,40,e,s,gg)){tSP.wxVkey=1
var oVP=_n('view')
_rz(z,oVP,'class',41,e,s,gg)
var xWP=_n('slot')
_rz(z,xWP,'name',42,e,s,gg)
_(oVP,xWP)
_(tSP,oVP)
var oXP=_v()
_(tSP,oXP)
var fYP=function(h1P,cZP,o2P,gg){
var o4P=_mz(z,'view',['bindlongpress',47,'bindtap',1,'class',2,'data-event-opts',3,'data-key',4],[],h1P,cZP,gg)
var a6P=_mz(z,'view',['class',52,'hoverClass',1],[],h1P,cZP,gg)
var t7P=_v()
_(a6P,t7P)
if(_oz(z,54,h1P,cZP,gg)){t7P.wxVkey=1
var b9P=_mz(z,'view',['bindanimationend',55,'class',1,'data-event-opts',2],[],h1P,cZP,gg)
_(t7P,b9P)
}
var o0P=_n('view')
_rz(z,o0P,'class',58,h1P,cZP,gg)
_(a6P,o0P)
var xAQ=_n('view')
_rz(z,xAQ,'class',59,h1P,cZP,gg)
var oBQ=_n('label')
_rz(z,oBQ,'class',60,h1P,cZP,gg)
var cDQ=_oz(z,61,h1P,cZP,gg)
_(oBQ,cDQ)
var fCQ=_v()
_(oBQ,fCQ)
if(_oz(z,62,h1P,cZP,gg)){fCQ.wxVkey=1
var hEQ=_mz(z,'redbag-activity',['bind:__l',63,'chooseSymbol',1,'class',2,'name',3,'redpockets',4,'scode',5,'type',6,'vueId',7],[],h1P,cZP,gg)
_(fCQ,hEQ)
}
fCQ.wxXCkey=1
fCQ.wxXCkey=3
_(xAQ,oBQ)
var oFQ=_n('label')
_rz(z,oFQ,'class',71,h1P,cZP,gg)
var cGQ=_v()
_(oFQ,cGQ)
if(_oz(z,72,h1P,cZP,gg)){cGQ.wxVkey=1
var oHQ=_n('view')
_rz(z,oHQ,'class',73,h1P,cZP,gg)
var lIQ=_mz(z,'image',['class',74,'src',1],[],h1P,cZP,gg)
_(oHQ,lIQ)
_(cGQ,oHQ)
}
var aJQ=_n('label')
_rz(z,aJQ,'class',76,h1P,cZP,gg)
var eLQ=_n('label')
_rz(z,eLQ,'class',77,h1P,cZP,gg)
var bMQ=_oz(z,78,h1P,cZP,gg)
_(eLQ,bMQ)
_(aJQ,eLQ)
var tKQ=_v()
_(aJQ,tKQ)
if(_oz(z,79,h1P,cZP,gg)){tKQ.wxVkey=1
var oNQ=_mz(z,'image',['alt',-1,'class',80,'src',1],[],h1P,cZP,gg)
_(tKQ,oNQ)
}
tKQ.wxXCkey=1
_(oFQ,aJQ)
cGQ.wxXCkey=1
_(xAQ,oFQ)
_(a6P,xAQ)
var e8P=_v()
_(a6P,e8P)
if(_oz(z,82,h1P,cZP,gg)){e8P.wxVkey=1
var xOQ=_n('view')
_rz(z,xOQ,'class',83,h1P,cZP,gg)
var oPQ=_v()
_(xOQ,oPQ)
if(_oz(z,84,h1P,cZP,gg)){oPQ.wxVkey=1
var cRQ=_mz(z,'stock-item-chart',['bind:__l',85,'cellStyle',1,'chooseSymbol',2,'class',3,'fillChart',4,'miniSize',5,'tabId',6,'vueId',7],[],h1P,cZP,gg)
_(oPQ,cRQ)
}
var fQQ=_v()
_(xOQ,fQQ)
if(_oz(z,93,h1P,cZP,gg)){fQQ.wxVkey=1
var hSQ=_n('view')
_rz(z,hSQ,'class',94,h1P,cZP,gg)
var oTQ=_mz(z,'view',['catchtap',95,'class',1,'data-event-opts',2],[],h1P,cZP,gg)
var cUQ=_oz(z,98,h1P,cZP,gg)
_(oTQ,cUQ)
_(hSQ,oTQ)
var oVQ=_mz(z,'view',['catchtap',99,'class',1,'data-event-opts',2],[],h1P,cZP,gg)
var lWQ=_n('view')
_rz(z,lWQ,'class',102,h1P,cZP,gg)
var aXQ=_oz(z,103,h1P,cZP,gg)
_(lWQ,aXQ)
_(oVQ,lWQ)
_(hSQ,oVQ)
_(fQQ,hSQ)
}
else{fQQ.wxVkey=2
var tYQ=_n('view')
_rz(z,tYQ,'class',104,h1P,cZP,gg)
var eZQ=_n('view')
_rz(z,eZQ,'class',105,h1P,cZP,gg)
var b1Q=_oz(z,106,h1P,cZP,gg)
_(eZQ,b1Q)
_(tYQ,eZQ)
var o2Q=_mz(z,'view',['catchtap',107,'class',1,'data-event-opts',2],[],h1P,cZP,gg)
var x3Q=_n('view')
_rz(z,x3Q,'class',110,h1P,cZP,gg)
var o4Q=_oz(z,111,h1P,cZP,gg)
_(x3Q,o4Q)
_(o2Q,x3Q)
_(tYQ,o2Q)
_(fQQ,tYQ)
}
oPQ.wxXCkey=1
oPQ.wxXCkey=3
fQQ.wxXCkey=1
_(e8P,xOQ)
}
else{e8P.wxVkey=2
var f5Q=_n('view')
_rz(z,f5Q,'class',112,h1P,cZP,gg)
var c6Q=_oz(z,113,h1P,cZP,gg)
_(f5Q,c6Q)
_(e8P,f5Q)
}
t7P.wxXCkey=1
e8P.wxXCkey=1
e8P.wxXCkey=3
_(o4P,a6P)
var l5P=_v()
_(o4P,l5P)
if(_oz(z,114,h1P,cZP,gg)){l5P.wxVkey=1
var h7Q=_n('view')
_rz(z,h7Q,'class',115,h1P,cZP,gg)
var c9Q=_n('label')
_rz(z,c9Q,'class',116,h1P,cZP,gg)
_(h7Q,c9Q)
var o0Q=_mz(z,'label',['catchtouchend',117,'catchtouchstart',1,'class',2,'data-event-opts',3,'data-event-params',4],[],h1P,cZP,gg)
var lAR=_oz(z,122,h1P,cZP,gg)
_(o0Q,lAR)
_(h7Q,o0Q)
var o8Q=_v()
_(h7Q,o8Q)
if(_oz(z,123,h1P,cZP,gg)){o8Q.wxVkey=1
var aBR=_mz(z,'label',['catchtouchend',124,'catchtouchstart',1,'class',2,'data-event-opts',3,'data-event-params',4],[],h1P,cZP,gg)
var tCR=_oz(z,129,h1P,cZP,gg)
_(aBR,tCR)
_(o8Q,aBR)
}
else{o8Q.wxVkey=2
var eDR=_mz(z,'label',['catchtouchend',130,'catchtouchstart',1,'class',2,'data-event-opts',3,'data-event-params',4],[],h1P,cZP,gg)
var bER=_oz(z,135,h1P,cZP,gg)
_(eDR,bER)
_(o8Q,eDR)
}
var oFR=_mz(z,'label',['catchtouchend',136,'catchtouchstart',1,'class',2,'data-event-opts',3,'data-event-params',4],[],h1P,cZP,gg)
var xGR=_oz(z,141,h1P,cZP,gg)
_(oFR,xGR)
_(h7Q,oFR)
var oHR=_mz(z,'label',['catchtouchend',142,'catchtouchstart',1,'class',2,'data-event-opts',3,'data-event-params',4],[],h1P,cZP,gg)
var fIR=_oz(z,147,h1P,cZP,gg)
_(oHR,fIR)
_(h7Q,oHR)
var cJR=_mz(z,'label',['catchtouchend',148,'catchtouchstart',1,'class',2,'data-event-opts',3,'data-event-params',4],[],h1P,cZP,gg)
var hKR=_oz(z,153,h1P,cZP,gg)
_(cJR,hKR)
_(h7Q,cJR)
var oLR=_mz(z,'button',['class',154,'data-comment',1,'data-name',2,'data-price',3,'data-stockType',4,'data-symbol',5,'data-type',6,'data-zde',7,'data-zdf',8,'data-zixuan',9,'openType',10,'plain',11],[],h1P,cZP,gg)
var cMR=_oz(z,166,h1P,cZP,gg)
_(oLR,cMR)
_(h7Q,oLR)
o8Q.wxXCkey=1
_(l5P,h7Q)
}
l5P.wxXCkey=1
l5P.wxXCkey=3
_(o2P,o4P)
return o2P
}
oXP.wxXCkey=4
_2z(z,45,fYP,e,s,gg,oXP,'stock','index','chooseSymbol')
var bUP=_v()
_(tSP,bUP)
if(_oz(z,167,e,s,gg)){bUP.wxVkey=1
var oNR=_n('view')
_rz(z,oNR,'class',168,e,s,gg)
var lOR=_n('view')
_rz(z,lOR,'class',169,e,s,gg)
_(oNR,lOR)
var aPR=_n('view')
_rz(z,aPR,'class',170,e,s,gg)
_(oNR,aPR)
var tQR=_n('view')
_rz(z,tQR,'class',171,e,s,gg)
_(oNR,tQR)
_(bUP,oNR)
}
bUP.wxXCkey=1
}
var eTP=_v()
_(aRP,eTP)
if(_oz(z,172,e,s,gg)){eTP.wxVkey=1
var eRR=_n('view')
_rz(z,eRR,'class',173,e,s,gg)
var oTR=_n('view')
_rz(z,oTR,'class',174,e,s,gg)
var xUR=_mz(z,'empty',['bind:__l',175,'class',1,'skin',2,'text',3,'vueId',4],[],e,s,gg)
_(oTR,xUR)
var oVR=_mz(z,'view',['catchtap',180,'class',1,'data-event-opts',2],[],e,s,gg)
var fWR=_v()
_(oVR,fWR)
if(_oz(z,183,e,s,gg)){fWR.wxVkey=1
var cXR=_n('view')
_rz(z,cXR,'class',184,e,s,gg)
_(fWR,cXR)
}
var hYR=_oz(z,185,e,s,gg)
_(oVR,hYR)
fWR.wxXCkey=1
_(oTR,oVR)
_(eRR,oTR)
var oZR=_n('slot')
_rz(z,oZR,'name',186,e,s,gg)
_(eRR,oZR)
var c1R=_mz(z,'scoped-slots-yy-activity-choose-recommend',['bind:__l',187,'class',1,'isCurrent',2],[],e,s,gg)
_(eRR,c1R)
var bSR=_v()
_(eRR,bSR)
if(_oz(z,190,e,s,gg)){bSR.wxVkey=1
var o2R=_n('view')
_rz(z,o2R,'class',191,e,s,gg)
_(bSR,o2R)
}
var l3R=_mz(z,'image',['alt',-1,'class',192,'src',1],[],e,s,gg)
_(eRR,l3R)
bSR.wxXCkey=1
_(eTP,eRR)
}
tSP.wxXCkey=1
tSP.wxXCkey=3
eTP.wxXCkey=1
eTP.wxXCkey=3
_(oNP,aRP)
var cOP=_v()
_(oNP,cOP)
if(_oz(z,194,e,s,gg)){cOP.wxVkey=1
var a4R=_v()
_(cOP,a4R)
if(_oz(z,195,e,s,gg)){a4R.wxVkey=1
var t5R=_mz(z,'view',['class',196,'style',1],[],e,s,gg)
var b7R=_oz(z,198,e,s,gg)
_(t5R,b7R)
var e6R=_v()
_(t5R,e6R)
if(_oz(z,199,e,s,gg)){e6R.wxVkey=1
var o8R=_n('label')
_rz(z,o8R,'class',200,e,s,gg)
var x9R=_oz(z,201,e,s,gg)
_(o8R,x9R)
_(e6R,o8R)
}
e6R.wxXCkey=1
_(a4R,t5R)
}
var o0R=_mz(z,'view',['class',202,'style',1],[],e,s,gg)
var fAS=_mz(z,'add-stock',['bind:__l',204,'bind:click',1,'class',2,'data-event-opts',3,'vueId',4],[],e,s,gg)
_(o0R,fAS)
_(cOP,o0R)
var cBS=_n('slot')
_rz(z,cBS,'name',209,e,s,gg)
_(cOP,cBS)
var hCS=_mz(z,'scoped-slots-yy-activity-choose-recommend',['bind:__l',210,'class',1,'isCurrent',2],[],e,s,gg)
_(cOP,hCS)
var oDS=_mz(z,'image',['alt',-1,'class',213,'src',1],[],e,s,gg)
_(cOP,oDS)
a4R.wxXCkey=1
}
var oPP=_v()
_(oNP,oPP)
if(_oz(z,215,e,s,gg)){oPP.wxVkey=1
var cES=_n('view')
_rz(z,cES,'class',216,e,s,gg)
_(oPP,cES)
}
var lQP=_v()
_(oNP,lQP)
if(_oz(z,217,e,s,gg)){lQP.wxVkey=1
var oFS=_n('view')
_rz(z,oFS,'class',218,e,s,gg)
_(lQP,oFS)
}
cOP.wxXCkey=1
cOP.wxXCkey=3
oPP.wxXCkey=1
lQP.wxXCkey=1
_(hMP,oNP)
}
hMP.wxXCkey=1
hMP.wxXCkey=3
_(fKP,cLP)
var lGS=_mz(z,'view',['class',219,'hidden',1],[],e,s,gg)
_(fKP,lGS)
_(lCP,fKP)
aDP.wxXCkey=1
aDP.wxXCkey=3
_(r,lCP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/portfolio/mpPortfolioList.wxml'] = [$gwx_XC_47, './pages/index/portfolio/mpPortfolioList.wxml'];else __wxAppCode__['pages/index/portfolio/mpPortfolioList.wxml'] = $gwx_XC_47( './pages/index/portfolio/mpPortfolioList.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/index/portfolio/mpPortfolioList.wxss'] = setCssToHead([".",[1],"layout.",[1],"data-v-ab27ff2e{display:flex}\n.",[1],"layout-align-center-center.",[1],"data-v-ab27ff2e,.",[1],"layout-align-start-center.",[1],"data-v-ab27ff2e{align-items:center;justify-content:center}\n.",[1],"layout-align-start-center.",[1],"data-v-ab27ff2e{justify-content:flex-start}\n.",[1],"layout-align-space-between.",[1],"data-v-ab27ff2e{justify-content:space-between}\n.",[1],"layout-align-start.",[1],"data-v-ab27ff2e{justify-content:flex-start}\n.",[1],"flex-1.",[1],"data-v-ab27ff2e{flex:1}\n.",[1],"align-r.",[1],"data-v-ab27ff2e{text-align:right}\n.",[1],"slide-header.",[1],"data-v-ab27ff2e{background-color:var(--fill-2);border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin}\n.",[1],"slide-header .",[1],"tabbar-container.",[1],"data-v-ab27ff2e{align-items:center;display:flex;padding-right:3.2vmin}\n.",[1],"slide-header .",[1],"options.",[1],"data-v-ab27ff2e{background:linear-gradient(90deg,hsla(0,0%,100%,0),#fff 30%,#fff);height:9.6vmin;padding-left:.8vmin;position:relative;width:7.733vmin}\n.",[1],"slide-header .",[1],"options .",[1],"optionsbtn.",[1],"data-v-ab27ff2e{background-image:url(https://st.gtimg.com/design/1660e23c3c48f9dc9a6eb7b00d3f0b86.png);background-position:100%;background-repeat:no-repeat;background-size:100%;height:4.267vmin;position:absolute;right:0;top:50%;transform:translateY(-50%);width:4.267vmin}\n@media (-webkit-min-device-pixel-ratio:2),(min-device-pixel-ratio:2){.",[1],"slide-header .",[1],"options .",[1],"optionsbtn.",[1],"data-v-ab27ff2e{height:64px}\n}@media (-webkit-min-device-pixel-ratio:3),(min-device-pixel-ratio:3){.",[1],"slide-header .",[1],"options .",[1],"optionsbtn.",[1],"data-v-ab27ff2e{height:60px}\n}.",[1],"slide-header .",[1],"options.",[1],"android .",[1],"optionsbtn.",[1],"data-v-ab27ff2e{height:7.733vmin}\n.",[1],"slide-header .",[1],"options.",[1],"black.",[1],"data-v-ab27ff2e{background:linear-gradient(90deg,rgba(18,22,31,0),#12161f 30%,#12161f)}\n.",[1],"slide-header .",[1],"options.",[1],"black .",[1],"optionsbtn.",[1],"data-v-ab27ff2e{background-image:url(https://st.gtimg.com/design/2961ed915b27ab3144f8ff8f49faf277.png)}\n.",[1],"slide-header .",[1],"tabbar-mp.",[1],"data-v-ab27ff2e{align-items:center;display:flex;flex-direction:row;flex-wrap:nowrap;white-space:nowrap}\n.",[1],"slide-header .",[1],"tabbar-nopadding.",[1],"data-v-ab27ff2e{padding-bottom:0!important}\n.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-ab27ff2e{flex:1;overflow:auto;padding-bottom:1.067vmin;position:relative}\n.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-ab27ff2e .",[1],"tabbar-scroll-wrapper{overflow:hidden;overflow-x:auto}\n.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-ab27ff2e .",[1],"tabbar-scroll-wrapper::-webkit-scrollbar{display:none}\n.",[1],"slide-header .",[1],"tabbar .",[1],"cont.",[1],"data-v-ab27ff2e,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-ab27ff2e .",[1],"cont{flex:none;padding:0 2.667vmin}\n.",[1],"slide-header .",[1],"tabbar .",[1],"cont.",[1],"data-v-ab27ff2e:first-child,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-ab27ff2e .",[1],"cont:first-child{padding-left:4vmin}\n.",[1],"slide-header .",[1],"tabbar .",[1],"tab.",[1],"data-v-ab27ff2e,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-ab27ff2e .",[1],"tab{color:var(--color-midgray-1);flex:none;font-size:4vmin;min-width:5.333vmin;padding-bottom:2.8vmin;padding-top:2.8vmin;text-align:center}\n.",[1],"slide-header .",[1],"tabbar .",[1],"tab.",[1],"selected.",[1],"data-v-ab27ff2e,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-ab27ff2e .",[1],"tab.",[1],"selected{color:var(--text-color-1);font-weight:500;position:relative}\n.",[1],"slide-header .",[1],"tabbar .",[1],"tab.",[1],"selected.",[1],"data-v-ab27ff2e:after,.",[1],"slide-header .",[1],"tabbar.",[1],"data-v-ab27ff2e .",[1],"tab.",[1],"selected:after{background-color:var(--color-primary-1);border-radius:.533vmin;bottom:.8vmin;box-sizing:border-box;content:\x22\x22;height:.8vmin;left:50%;position:absolute;transform:translateX(-50%);width:3.2vmin}\n.",[1],"slide-header .",[1],"tabbar .",[1],"tab.",[1],"data-v-ab27ff2e{display:inline-flex}\n.",[1],"slide-header .",[1],"adv-banner.",[1],"data-v-ab27ff2e{background:var(--fill-1)}\n.",[1],"stock-code-wrapper.",[1],"data-v-ab27ff2e{align-items:flex-start;display:flex}\n.",[1],"content-wrapper .",[1],"rcmd-cards.",[1],"data-v-ab27ff2e{bottom:0;left:0;position:absolute;right:0}\n.",[1],"content-wrapper .",[1],"empty-tip.",[1],"data-v-ab27ff2e{height:40vmin}\n.",[1],"content-wrapper .",[1],"empty-tip.",[1],"data-v-ab27ff2e .",[1],"text{color:#6c7eb3!important}\n.",[1],"hk-message.",[1],"data-v-ab27ff2e{color:var(--text-color-5);font-size:2.933vmin;height:8.8vmin;line-height:8.8vmin;padding:0 4vmin}\n.",[1],"empty-page.",[1],"data-v-ab27ff2e{border-bottom-left-radius:2.133vmin;border-bottom-right-radius:2.133vmin;padding:6.4vmin 0;text-align:center}\n.",[1],"empty-page.",[1],"wzq.",[1],"data-v-ab27ff2e .",[1],"text{color:#a7b0c4}\n.",[1],"empty-page.",[1],"data-v-ab27ff2e .",[1],"container{background-color:initial!important;flex:none;height:26.667vmin}\n.",[1],"empty-page.",[1],"data-v-ab27ff2e .",[1],"text{color:var(--color-midgray-2);font-size:3.733vmin;line-height:5.333vmin}\n.",[1],"empty-page .",[1],"add-stock-btn.",[1],"data-v-ab27ff2e{background-color:var(--color-red);border-radius:1.067vmin;color:var(--color-white);display:inline-flex;font-size:3.2vmin;height:7.467vmin;line-height:7.467vmin;margin:5.333vmin auto 0;padding:0 2.133vmin}\n.",[1],"empty-page .",[1],"add-stock-btn .",[1],"icon-add-bold.",[1],"data-v-ab27ff2e{background:url(https://st.gtimg.com/design/e784449d96c8862608ec39a32ad696be.png);background-size:100% 100%;height:3.2vmin;margin-right:.533vmin;position:relative;width:3.2vmin}\n.",[1],"empty-page .",[1],"hot-search.",[1],"data-v-ab27ff2e{color:var(--color-midgray-2);font-size:3.733vmin}\n.",[1],"empty-page .",[1],"icon-tencent.",[1],"data-v-ab27ff2e{bottom:4vmin;color:var(--border-heavy);font-size:3.467vmin;left:0;margin:0 auto;position:absolute;width:100%}\n.",[1],"empty-page .",[1],"ico-arrow.",[1],"data-v-ab27ff2e{border-color:var(--color-lightgray-2);border-bottom-color:transparent;border-style:dashed dashed dashed solid;border-top-color:transparent;border-width:.667vmin 0 .667vmin .667vmin;font-size:0;line-height:0;margin-left:1.067vmin;position:relative;top:.267vmin}\n.",[1],"slide-header-placeholder.",[1],"data-v-ab27ff2e{background-color:var(--fill-2);border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin;height:11.733vmin}\n.",[1],"slide-header.",[1],"hidden.",[1],"data-v-ab27ff2e{visibility:hidden}\n.",[1],"stock-scroll-list.",[1],"data-v-ab27ff2e{box-sizing:border-box;position:relative}\n.",[1],"stock-scroll-list .",[1],"scroll-view-content.",[1],"data-v-ab27ff2e{min-height:100%;position:relative}\n.",[1],"add-touch.",[1],"data-v-ab27ff2e{position:relative}\n.",[1],"add-touch.",[1],"data-v-ab27ff2e::after{bottom:-3.067vmin;content:\x22\x22;left:0;position:absolute;right:-1.333vmin;top:-3.067vmin}\n.",[1],"mp-list-placeholder.",[1],"data-v-ab27ff2e{height:18.667vmin}\n.",[1],"mp-list-placeholder.",[1],"showPrivacyPolicyBar.",[1],"data-v-ab27ff2e{height:27.2vmin}\n.",[1],"black.",[1],"content-wrapper .",[1],"long-press-placeholder.",[1],"data-v-ab27ff2e{background-color:#000}\n.",[1],"loading-dots.",[1],"data-v-ab27ff2e{background:var(--fill-2);box-sizing:border-box;display:flex;height:17.067vmin;justify-content:center;padding-top:6.4vmin}\n.",[1],"loading-dots .",[1],"dot.",[1],"data-v-ab27ff2e{background:#afafb3;border-radius:50%;height:1.867vmin;margin:0 .8vmin;width:1.867vmin}\n.",[1],"stock-item.",[1],"data-v-ab27ff2e{cursor:pointer;position:relative}\n.",[1],"stock-item .",[1],"bg-trans.",[1],"data-v-ab27ff2e{animation:bg-transition-data-v-ab27ff2e 1s ease-in-out;bottom:0;left:0;position:absolute;right:0;top:0;z-index:1}\n.",[1],"item-wrap.",[1],"data-v-ab27ff2e{align-items:center;box-sizing:border-box;display:flex;height:100%;justify-content:space-between;padding:3.067vmin 3.2vmin;position:relative;transform:translateX(0)}\n.",[1],"item-wrap.",[1],"star.",[1],"data-v-ab27ff2e{background-color:rgba(245,246,250,.4)}\n.",[1],"item-wrap.",[1],"star.",[1],"last-star.",[1],"data-v-ab27ff2e{border-bottom:.133vmin solid var(--border-light)}\n.",[1],"item-wrap .",[1],"column.",[1],"data-v-ab27ff2e{z-index:3}\n.",[1],"item-wrap .",[1],"stock-info.",[1],"data-v-ab27ff2e{max-width:34.667vmin}\n.",[1],"item-wrap .",[1],"stock-info-name.",[1],"data-v-ab27ff2e{font-size:4.267vmin;font-weight:400;line-height:5.867vmin}\n.",[1],"item-wrap .",[1],"stock-info-name.",[1],"ellipsis-text.",[1],"data-v-ab27ff2e{white-space:nowrap}\n.",[1],"item-wrap .",[1],"stock-info-name.",[1],"small.",[1],"data-v-ab27ff2e{font-size:3.2vmin}\n.",[1],"item-wrap .",[1],"stock-info-scode.",[1],"data-v-ab27ff2e{align-items:center;display:flex;font-size:3.2vmin;font-weight:400;justify-content:flex-start;line-height:4vmin;padding-top:1.067vmin}\n.",[1],"item-wrap .",[1],"stock-info-scode .",[1],"market-icon.",[1],"data-v-ab27ff2e{margin-right:1.067vmin;min-width:4vmin}\n.",[1],"item-wrap .",[1],"stock-info .",[1],"delay.",[1],"data-v-ab27ff2e{color:var(--color-lightgray-1);height:2.933vmin;margin-left:.533vmin;width:2.933vmin}\n.",[1],"item-wrap .",[1],"stock-price-block.",[1],"data-v-ab27ff2e{align-items:flex-end;display:flex;flex-direction:column;width:24vmin}\n.",[1],"item-wrap .",[1],"stock-price.",[1],"data-v-ab27ff2e{font-size:4.267vmin;font-weight:400;line-height:5.867vmin;margin-bottom:1.067vmin}\n.",[1],"item-wrap .",[1],"stock-rise-info.",[1],"data-v-ab27ff2e{font-size:3.733vmin;font-weight:400;line-height:4vmin}\n.",[1],"item-wrap .",[1],"stock-unusable.",[1],"data-v-ab27ff2e{color:var(--color-lightgray-2);font-size:3.2vmin;z-index:2}\n.",[1],"item-wrap .",[1],"stock-code.",[1],"data-v-ab27ff2e{font-size:3.2vmin;line-height:3.867vmin}\n.",[1],"item-wrap .",[1],"stock-code-wrapper.",[1],"data-v-ab27ff2e{align-items:center;display:flex}\n.",[1],"bg-gradient-animate.",[1],"data-v-ab27ff2e{animation:opacity-change-data-v-ab27ff2e 1.2s ease-in-out;bottom:0;left:0;opacity:0;position:absolute;right:0;top:0;z-index:1}\n.",[1],"animate-rise.",[1],"data-v-ab27ff2e{background:rgba(230,53,53,.04)!important}\n.",[1],"animate-drop.",[1],"data-v-ab27ff2e{background:rgba(28,170,60,.04)!important}\n.",[1],"black.",[1],"animate-rise.",[1],"data-v-ab27ff2e{background:linear-gradient(90deg,#12161f 30%,#26171b)!important}\n.",[1],"black.",[1],"animate-drop.",[1],"data-v-ab27ff2e{background:linear-gradient(90deg,#12161f 30%,#163b25)!important}\n@keyframes opacity-change-data-v-ab27ff2e{0%{opacity:0}\n50%{opacity:1}\n100%{opacity:0}\n}.",[1],"new-market-icon.",[1],"data-v-ab27ff2e{margin-right:1.067vmin}\n.",[1],"market-icon-img.",[1],"data-v-ab27ff2e{display:block;height:2.667vmin;width:3.733vmin}\n.",[1],"stock-info-name.",[1],"data-v-ab27ff2e{display:block;overflow:hidden;text-align:left;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"stock-info-name .",[1],"yy-activity-wave-redbag.",[1],"data-v-ab27ff2e,.",[1],"stock-info-name.",[1],"data-v-ab27ff2e .",[1],"redbag{display:inline-block;margin-left:1.067vmin;position:relative;top:.4vmin}\n.",[1],"stock-info-name.",[1],"data-v-ab27ff2e .",[1],"yy-redpocket-choose{display:inline-block}\n.",[1],"bg-rise.",[1],"data-v-ab27ff2e{color:var(--color-rise)}\n.",[1],"bg-drop.",[1],"data-v-ab27ff2e{color:var(--color-drop)}\n.",[1],"bg-peace.",[1],"data-v-ab27ff2e,.",[1],"bg-stop.",[1],"data-v-ab27ff2e{color:var(--color-equal)}\n.",[1],"text-gray.",[1],"data-v-ab27ff2e{color:var(--text-color-4)}\n.",[1],"text-black.",[1],"data-v-ab27ff2e{color:var(--text-color-1)}\n[data-rise-drop-mode\x3dgreen-up-red-down] .",[1],"animate-rise.",[1],"data-v-ab27ff2e{background:linear-gradient(90deg,#fff 30%,#dbf4e3)!important}\n[data-rise-drop-mode\x3dgreen-up-red-down] .",[1],"animate-drop.",[1],"data-v-ab27ff2e{background:linear-gradient(90deg,#fff 30%,#ffe9eb)!important}\n.",[1],"long-press-placeholder.",[1],"data-v-ab27ff2e{background-color:#e9ebf0;bottom:0;left:0;opacity:0;position:absolute;right:0;top:0;transition:all .6s ease-in-out;z-index:1}\n.",[1],"long-press .",[1],"long-press-placeholder.",[1],"data-v-ab27ff2e,.",[1],"press .",[1],"long-press-placeholder.",[1],"data-v-ab27ff2e{opacity:1}\n@keyframes bg-transition-data-v-ab27ff2e{from{background:#f8f9fa}\nto{background:#fff}\n}.",[1],"bg-trans.",[1],"data-v-ab27ff2e{animation:bg-transition-data-v-ab27ff2e 1s ease-in-out;bottom:0;left:0;position:absolute;right:0;top:0;z-index:1}\n.",[1],"item-chart-wrapper.",[1],"data-v-ab27ff2e{align-items:center;display:flex}\n.",[1],"pop-action.",[1],"data-v-ab27ff2e,.",[1],"stock-chart-price.",[1],"data-v-ab27ff2e{display:flex;flex-direction:row}\n.",[1],"pop-action.",[1],"data-v-ab27ff2e{background-color:#12161f;border-radius:2.133vmin;color:#fff;font-size:3.467vmin;height:8.533vmin;left:10.667vmin;line-height:8.533vmin;position:absolute;top:-5.867vmin;width:fit-content;z-index:15}\n.",[1],"pop-action .",[1],"share-button.",[1],"data-v-ab27ff2e{border:none;box-sizing:border-box;color:#fff;font-size:3.467vmin;font-weight:400;height:8.533vmin;line-height:8.533vmin;padding:0 4.267vmin;white-space:nowrap;z-index:16}\n.",[1],"pop-action .",[1],"arrow-btm.",[1],"data-v-ab27ff2e{background-image:url(https://st.gtimg.com/design/f0b2b2b11a21f3a4bd50b82950bf82ed.png);background-position:0 0;background-repeat:no-repeat;background-size:100%;bottom:-1.867vmin;height:1.867vmin;position:absolute;right:35%;width:4.533vmin}\n.",[1],"pop-action .",[1],"block.",[1],"data-v-ab27ff2e,.",[1],"pop-action wx-span.",[1],"data-v-ab27ff2e{box-sizing:border-box;padding-left:4.267vmin;text-align:center}\n.",[1],"pop-action .",[1],"block.",[1],"data-v-ab27ff2e:last-child,.",[1],"pop-action wx-span.",[1],"data-v-ab27ff2e:last-child{border-right:none;padding-right:4.267vmin}\n.",[1],"pop-action .",[1],"btn-share.",[1],"data-v-ab27ff2e{color:#fff;font-size:3.467vmin;line-height:8.533vmin}\n.",[1],"pop-action.",[1],"reverse.",[1],"data-v-ab27ff2e{top:12vmin}\n.",[1],"pop-action.",[1],"reverse .",[1],"arrow-btm.",[1],"data-v-ab27ff2e{bottom:0;top:-1.867vmin;transform:rotate(180deg)}\n.",[1],"portfolio-mask.",[1],"data-v-ab27ff2e{background:linear-gradient(180deg,hsla(0,0%,100%,0),#fff);bottom:0;height:36.267vmin;left:0;position:fixed;width:100%}\n.",[1],"add-stock-tail-border.",[1],"data-v-ab27ff2e{background-color:var(--fill-2);border-bottom-left-radius:2.133vmin;border-bottom-right-radius:2.133vmin}\n.",[1],"sortable-captions.",[1],"data-v-ab27ff2e{align-items:center;background-color:var(--fill-2);display:flex;justify-content:space-between}\n.",[1],"sortable-captions .",[1],"stock-title.",[1],"data-v-ab27ff2e{color:var(--text-color-4);font-size:3.2vmin;line-height:4.533vmin;padding-left:3.2vmin}\n.",[1],"dynamic-height-wrapper.",[1],"data-v-ab27ff2e{overflow:hidden;transform:translateZ(0)}\n.",[1],"dynamic-height-wrapper.",[1],"with-radius.",[1],"data-v-ab27ff2e{border-bottom-left-radius:2.133vmin;border-bottom-right-radius:2.133vmin}\n.",[1],"scroll-content.",[1],"data-v-ab27ff2e{background-color:var(--fill-2)}\n.",[1],"scroll-content.",[1],"with-radius.",[1],"data-v-ab27ff2e{background:none;border-bottom-left-radius:2.133vmin;border-bottom-right-radius:2.133vmin;padding-bottom:18.667vmin}\n.",[1],"scroll-content .",[1],"empty-page.",[1],"data-v-ab27ff2e{background-color:var(--fill-2)}\n.",[1],"dynamic-height-fix-placeholder.",[1],"data-v-ab27ff2e{height:.133vmin}\n.",[1],"dynamic-height-fix-placeholder.",[1],"show-bar.",[1],"data-v-ab27ff2e{height:10.667vmin}\n.",[1],"abt-Bright .",[1],"stock-info.",[1],"data-v-ab27ff2e,.",[1],"abt-Concise .",[1],"stock-info.",[1],"data-v-ab27ff2e,.",[1],"abt-Shadow .",[1],"stock-info.",[1],"data-v-ab27ff2e{max-width:32vmin}\n.",[1],"abt-Bright .",[1],"stock-price.",[1],"data-v-ab27ff2e,.",[1],"abt-Concise .",[1],"stock-price.",[1],"data-v-ab27ff2e,.",[1],"abt-Shadow .",[1],"stock-price.",[1],"data-v-ab27ff2e{font-size:4.267vmin;font-weight:400;line-height:5.867vmin;width:21.2vmin}\n.",[1],"abt-Bright .",[1],"stock-rise.",[1],"data-v-ab27ff2e,.",[1],"abt-Concise .",[1],"stock-rise.",[1],"data-v-ab27ff2e,.",[1],"abt-Shadow .",[1],"stock-rise.",[1],"data-v-ab27ff2e{width:21.333vmin}\n.",[1],"abt-Bright .",[1],"stock-rise .",[1],"stock-rise-info.",[1],"data-v-ab27ff2e,.",[1],"abt-Concise .",[1],"stock-rise .",[1],"stock-rise-info.",[1],"data-v-ab27ff2e,.",[1],"abt-Shadow .",[1],"stock-rise .",[1],"stock-rise-info.",[1],"data-v-ab27ff2e{align-items:center;border-radius:.533vmin;color:var(--color-white);display:flex;font-size:4.267vmin;font-weight:400;height:6.4vmin;justify-content:center;line-height:6.4vmin;margin-left:3.2vmin;text-align:center;width:18.133vmin}\n.",[1],"abt-Bright .",[1],"stock-rise .",[1],"small.",[1],"data-v-ab27ff2e,.",[1],"abt-Concise .",[1],"stock-rise .",[1],"small.",[1],"data-v-ab27ff2e,.",[1],"abt-Shadow .",[1],"stock-rise .",[1],"small.",[1],"data-v-ab27ff2e{font-size:3.2vmin}\n.",[1],"abt-Bright .",[1],"stock-chart-price.",[1],"data-v-ab27ff2e,.",[1],"abt-Concise .",[1],"stock-chart-price.",[1],"data-v-ab27ff2e,.",[1],"abt-Shadow .",[1],"stock-chart-price.",[1],"data-v-ab27ff2e{align-items:center;display:flex;flex-direction:row;justify-content:flex-end;width:calc(100% - 32vmin)}\n.",[1],"abt-Bright .",[1],"price-rise-group.",[1],"data-v-ab27ff2e,.",[1],"abt-Concise .",[1],"price-rise-group.",[1],"data-v-ab27ff2e,.",[1],"abt-Shadow .",[1],"price-rise-group.",[1],"data-v-ab27ff2e{display:flex;flex-direction:row;margin-left:1.333vmin;z-index:3}\n.",[1],"abt-Concise .",[1],"bg-rise.",[1],"data-v-ab27ff2e,.",[1],"abt-Shadow .",[1],"bg-rise.",[1],"data-v-ab27ff2e{background-color:#fdefef;color:var(--color-rise)!important}\n.",[1],"abt-Concise .",[1],"bg-drop.",[1],"data-v-ab27ff2e,.",[1],"abt-Shadow .",[1],"bg-drop.",[1],"data-v-ab27ff2e{background-color:#edf8ef;color:var(--color-drop)!important}\n.",[1],"abt-Concise .",[1],"bg-peace.",[1],"data-v-ab27ff2e,.",[1],"abt-Concise .",[1],"bg-stop.",[1],"data-v-ab27ff2e,.",[1],"abt-Shadow .",[1],"bg-peace.",[1],"data-v-ab27ff2e,.",[1],"abt-Shadow .",[1],"bg-stop.",[1],"data-v-ab27ff2e{background-color:#f4f5f7;color:#7a8499!important}\n.",[1],"abt-Bright .",[1],"bg-rise.",[1],"data-v-ab27ff2e{background-color:var(--color-rise)}\n.",[1],"abt-Bright .",[1],"bg-drop.",[1],"data-v-ab27ff2e{background-color:var(--color-drop)}\n.",[1],"abt-Bright .",[1],"bg-peace.",[1],"data-v-ab27ff2e,.",[1],"abt-Bright .",[1],"bg-stop.",[1],"data-v-ab27ff2e{background-color:var(--color-equal)}\n.",[1],"logo.",[1],"data-v-ab27ff2e{bottom:6.4vmin;height:4.8vmin;left:0;margin:0 auto;position:absolute;right:0;width:24.267vmin;z-index:-1}\n.",[1],"logo.",[1],"show-bar.",[1],"data-v-ab27ff2e{bottom:16.533vmin}\n.",[1],"logo.",[1],"show-privacy.",[1],"data-v-ab27ff2e{margin-bottom:8.533vmin}\n.",[1],"empty-privacy-placeholder.",[1],"data-v-ab27ff2e{height:8.533vmin}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/index/portfolio/mpPortfolioList.wxss:1:11314)",{path:"./pages/index/portfolio/mpPortfolioList.wxss"});
}$gwx_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_48 || [];
function gz$gwx_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'trade-box _div'])
Z([3,'__l'])
Z([3,'074fbb70-1'])
Z(z[1])
Z([3,'top-bar'])
Z([3,'trade'])
Z([1,true])
Z([3,'074fbb70-2'])
Z([[2,'!'],[[7],[3,'pageStatus']]])
Z(z[1])
Z([3,'asset-container'])
Z([3,'my'])
Z([[7],[3,'pageHide']])
Z([[7],[3,'statData']])
Z([[7],[3,'assetStyle']])
Z([3,'074fbb70-3'])
Z(z[1])
Z([3,'__e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleError']],[[4],[[5],[[4],[[5],[1,'onErrorRetry']]]]]]]]])
Z([[7],[3,'statusStyle']])
Z([[7],[3,'pageStatus']])
Z([3,'074fbb70-4'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_48=true;
var x=['./pages/index/trade.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_48_1()
var tIS=_n('view')
_rz(z,tIS,'class',0,e,s,gg)
var bKS=_mz(z,'mp-privacy-dialog',['bind:__l',1,'vueId',1],[],e,s,gg)
_(tIS,bKS)
var oLS=_mz(z,'top-bar',['bind:__l',3,'class',1,'from',2,'hideSearch',3,'vueId',4],[],e,s,gg)
_(tIS,oLS)
var eJS=_v()
_(tIS,eJS)
if(_oz(z,8,e,s,gg)){eJS.wxVkey=1
var xMS=_mz(z,'asset',['bind:__l',9,'class',1,'openfrom',2,'pageHide',3,'statData',4,'style',5,'vueId',6],[],e,s,gg)
_(eJS,xMS)
}
else{eJS.wxVkey=2
var oNS=_mz(z,'st-status',['bind:__l',16,'bind:handleError',1,'data-event-opts',2,'style',3,'type',4,'vueId',5],[],e,s,gg)
_(eJS,oNS)
}
eJS.wxXCkey=1
eJS.wxXCkey=3
eJS.wxXCkey=3
_(r,tIS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/trade.wxml'] = [$gwx_XC_48, './pages/index/trade.wxml'];else __wxAppCode__['pages/index/trade.wxml'] = $gwx_XC_48( './pages/index/trade.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/index/trade.wxss'] = setCssToHead(["body{padding:0!important}\n.",[1],"trade-box{display:flex;flex-direction:column;height:100%}\n.",[1],"asset-container{overflow-y:scroll}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/index/trade.wxss:1:1)",{path:"./pages/index/trade.wxss"});
}$gwx_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_49 || [];
function gz$gwx_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'canvas'])
Z([a,[3,'width: '],[[7],[3,'width']],[3,'px; height: '],[[7],[3,'height']],[3,'px;']])
Z([3,'2d'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_49=true;
var x=['./wxcomponents/wxml-to-canvas/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_49_1()
var cPS=_mz(z,'canvas',['id',0,'style',1,'type',1],[],e,s,gg)
_(r,cPS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['wxcomponents/wxml-to-canvas/index.wxml'] = [$gwx_XC_49, './wxcomponents/wxml-to-canvas/index.wxml'];else __wxAppCode__['wxcomponents/wxml-to-canvas/index.wxml'] = $gwx_XC_49( './wxcomponents/wxml-to-canvas/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['wxcomponents/wxml-to-canvas/index.wxss'] = setCssToHead([],undefined,{path:"./wxcomponents/wxml-to-canvas/index.wxss"});
}