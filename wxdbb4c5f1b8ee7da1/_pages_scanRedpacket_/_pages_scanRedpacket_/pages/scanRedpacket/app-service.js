var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/scanRedpacket/index.json'] = {"navigationBarTitleText":"扫码抽奖","usingComponents":{"movie-card":"./sub-package/components/movie-card/index"}};
		__wxAppCode__['pages/scanRedpacket/prizelist.json'] = {"navigationBarTitleText":"奖品列表","usingComponents":{}};
		__wxAppCode__['pages/scanRedpacket/sub-package/components/movie-card/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/scanRedpacket/success.json'] = {"navigationBarTitleText":"提交结果","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/scanRedpacket/index.wxml"]=["./footer.wxml","./pages/scanRedpacket/template/_pop-log.wxml",];__WXML_DEP__["./pages/scanRedpacket/prizelist.wxml"]=["./footer.wxml","./pages/scanRedpacket/template/_pop-log.wxml",];__WXML_DEP__["./pages/scanRedpacket/success.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx43 || [];
function gz$gwx43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_1)return __WXML_GLOBAL__.ops_cached.$gwx43_1
__WXML_GLOBAL__.ops_cached.$gwx43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fail-pop'])
Z([3,'unwin-pop'])
Z([3,'succ-pop'])
Z([3,'address-pop'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_1);return __WXML_GLOBAL__.ops_cached.$gwx43_1
}
__WXML_GLOBAL__.ops_set.$gwx43=z;
__WXML_GLOBAL__.ops_init.$gwx43=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/scanRedpacket/template/_pop-log.wxml'];d_[x[0]]={}
d_[x[0]]["fail-pop"]=function(e,s,r,gg){
var z=gz$gwx43_1()
var b=x[0]+':fail-pop'
r.wxVkey=b
gg.f=$gdc(f_["./pages/scanRedpacket/template/_pop-log.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["unwin-pop"]=function(e,s,r,gg){
var z=gz$gwx43_1()
var b=x[0]+':unwin-pop'
r.wxVkey=b
gg.f=$gdc(f_["./pages/scanRedpacket/template/_pop-log.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["succ-pop"]=function(e,s,r,gg){
var z=gz$gwx43_1()
var b=x[0]+':succ-pop'
r.wxVkey=b
gg.f=$gdc(f_["./pages/scanRedpacket/template/_pop-log.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["address-pop"]=function(e,s,r,gg){
var z=gz$gwx43_1()
var b=x[0]+':address-pop'
r.wxVkey=b
gg.f=$gdc(f_["./pages/scanRedpacket/template/_pop-log.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx43_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/scanRedpacket/template/_pop-log.wxml'] = [$gwx43, './pages/scanRedpacket/template/_pop-log.wxml'];else __wxAppCode__['pages/scanRedpacket/template/_pop-log.wxml'] = $gwx43( './pages/scanRedpacket/template/_pop-log.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/scanRedpacket/scripts/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var n=e.apply(this,arguments);return new Promise((function(e,t){return function r(i,o){try{var a=n[i](o),u=a.value}catch(e){return void t(e)}if(!a.done)return Promise.resolve(u).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(u)}("next")}))}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getMovieListStatus=exports.sendAddress=exports.verify=exports.getPrizeList=void 0;var n,t=Object.assign||function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},r=(exports.getPrizeList=(n=e(regeneratorRuntime.mark((function e(){var n;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=i.$user||{},e.abrupt("return",i.request().get("/media/activity/scan/prizes.json").header({token:n.token,"content-type":"application/json"}).host("api").allowErrObj().end().then((function(e){return e.body})));case 2:case"end":return e.stop()}}),e,this)}))),function(){return n.apply(this,arguments)}),exports.verify=function(){var n=e(regeneratorRuntime.mark((function e(n){var o,a,u,s,c,p,d,f,h;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,r.prepareCommonParam)();case 2:return o=e.sent,a=o.uuid,u=o.version_name,s=o.ci,c=o.channelId,p=o.clientType,d=o.wechatFingerprint,e.next=11,i.deviceInfoByQQ({},!1).catch((function(){}));case 11:return f=e.sent,h=i.$user||{},e.abrupt("return",i.request().post("/media/activity/scan/v2/verify.json").header({"content-type":"application/json",token:h.token,uuid:a,version:u,ci:s,channelId:c,clientType:p}).host("api").send(t({},n,{wechatFingerprint:d,deviceInfoByQQ:f,appId:i.appId,openId:h.openId})).allowErrObj().end().then((function(e){return e.body})));case 14:case"end":return e.stop()}}),e,this)})));return function(e){return n.apply(this,arguments)}}(),exports.sendAddress=function(){var n=e(regeneratorRuntime.mark((function e(n){var o,a,u,s,c,p,d,f,h;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,r.prepareCommonParam)();case 2:return o=e.sent,a=o.uuid,u=o.version_name,s=o.ci,c=o.channelId,p=o.clientType,d=o.wechatFingerprint,e.next=11,i.deviceInfoByQQ({},!1).catch((function(){}));case 11:return f=e.sent,h=i.$user||{},e.abrupt("return",i.request().post("/media/activity/scan/prize/address.json").query(t({},n,{wechatFingerprint:d,deviceInfoByQQ:f,appId:i.appId,openId:h.openId})).header({"content-type":"application/json",token:h.token,uuid:a,version:u,ci:s,channelId:c,clientType:p}).host("api").allowErrObj().end().then((function(e){return e.body})));case 14:case"end":return e.stop()}}),e,this)})));return function(e){return n.apply(this,arguments)}}(),exports.getMovieListStatus=function(){var n=e(regeneratorRuntime.mark((function e(n){var o,a,u,s,c,p,d;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,r.prepareCommonParam)();case 2:return o=e.sent,a=o.uuid,u=o.version_name,s=o.ci,c=o.channelId,p=o.clientType,d=i.$user||{},e.abrupt("return",i.request().get("/media/activity/scan/movieStatus").header({"content-type":"application/json",token:d.token,uuid:a,version:u,ci:s,channelId:c,clientType:p}).host("api").query(t({},n,{channelId:c})).end().then((function(e){return e.body})));case 10:case"end":return e.stop()}}),e,this)})));return function(e){return n.apply(this,arguments)}}(),require("../../../scripts/utils")),i=getApp()}();
},{isPage:false,isComponent:false,currentFile:'pages/scanRedpacket/scripts/api.js'});$gwx43_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_0 || [];
function gz$gwx43_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'errorPage']]])
Z([3,'bg-img'])
Z([3,'movie-card-container'])
Z([[7],[3,'multipleMovie']])
Z([3,'multiple-movie-container'])
Z([[7],[3,'multipleMovieBtn']])
Z([[7],[3,'leftPoster']])
Z([[7],[3,'rightPoster']])
Z([[7],[3,'movieId']])
Z([3,'wishTap'])
Z([[7],[3,'isUnWish']])
Z([[7],[3,'movie']])
Z([3,'movie-card'])
Z([[2,'&&'],[[7],[3,'popType']],[[6],[[7],[3,'popType']],[3,'length']]])
Z([3,'closePop'])
Z([3,'pop-cover'])
Z([[2,'==='],[[7],[3,'popType']],[1,'success']])
Z([[8],'popWord',[[7],[3,'popWord']]])
Z([3,'succ-pop'])
Z([[2,'==='],[[7],[3,'popType']],[1,'fail']])
Z(z[17])
Z([3,'fail-pop'])
Z([[2,'==='],[[7],[3,'popType']],[1,'unWin']])
Z(z[17])
Z([3,'unwin-pop'])
Z([[2,'==='],[[7],[3,'popType']],[1,'address']])
Z(z[17])
Z([3,'address-pop'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_0=true;
var x=['./pages/scanRedpacket/index.wxml','template/_pop-log.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_0_1()
var xC=e_[x[0]].i
var oD=e_[x[0]].j
_ai(xC,x[1],e_,x[0],1,1)
var fE=_v()
_(r,fE)
if(_oz(z,0,e,s,gg)){fE.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',1,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',2,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,3,e,s,gg)){cI.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',4,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,5,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,6,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(lK,eN)
if(_oz(z,7,e,s,gg)){eN.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
_(cI,lK)
}
else{cI.wxVkey=2
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,8,e,s,gg)){oJ.wxVkey=1
var bO=_mz(z,'movie-card',['bindwishTap',9,'isUnWish',1,'movie',2,'templateType',3],[],e,s,gg)
_(oJ,bO)
}
cI.wxXCkey=1
oJ.wxXCkey=1
oJ.wxXCkey=3
_(cF,oH)
var hG=_v()
_(cF,hG)
if(_oz(z,13,e,s,gg)){hG.wxVkey=1
var oP=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,16,e,s,gg)){xQ.wxVkey=1
var oR=_v()
_(xQ,oR)
var fS=_oz(z,18,e,s,gg)
var cT=_gd(x[0],fS,e_,d_)
if(cT){
var hU=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
oR.wxXCkey=3
cT(hU,hU,oR,gg)
gg.f=cur_globalf
}
else _w(fS,x[0],1,1418)
}
else if(_oz(z,19,e,s,gg)){xQ.wxVkey=2
var oV=_v()
_(xQ,oV)
var cW=_oz(z,21,e,s,gg)
var oX=_gd(x[0],cW,e_,d_)
if(oX){
var lY=_1z(z,20,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[0],1,1505)
}
else if(_oz(z,22,e,s,gg)){xQ.wxVkey=3
var aZ=_v()
_(xQ,aZ)
var t1=_oz(z,24,e,s,gg)
var e2=_gd(x[0],t1,e_,d_)
if(e2){
var b3=_1z(z,23,e,s,gg) || {}
var cur_globalf=gg.f
aZ.wxXCkey=3
e2(b3,b3,aZ,gg)
gg.f=cur_globalf
}
else _w(t1,x[0],1,1593)
}
else if(_oz(z,25,e,s,gg)){xQ.wxVkey=4
var o4=_v()
_(xQ,o4)
var x5=_oz(z,27,e,s,gg)
var o6=_gd(x[0],x5,e_,d_)
if(o6){
var f7=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[0],1,1684)
}
xQ.wxXCkey=1
_(hG,oP)
}
hG.wxXCkey=1
_(fE,cF)
}
else{fE.wxVkey=2
}
_ic(x[2],e_,x[0],e,s,r,gg);
fE.wxXCkey=1
fE.wxXCkey=3
xC.pop()
oD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/scanRedpacket/index.wxml'] = [$gwx43_XC_0, './pages/scanRedpacket/index.wxml'];else __wxAppCode__['pages/scanRedpacket/index.wxml'] = $gwx43_XC_0( './pages/scanRedpacket/index.wxml' );
	;__wxRoute = "pages/scanRedpacket/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/scanRedpacket/index.js";define("pages/scanRedpacket/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(t[o]=i[o])}return t},i=require("./scripts/api"),o=require("../../scripts/utils"),a=require("../../scripts/cloud"),s=(t=a)&&t.__esModule?t:{default:t},r=require("../../scripts/movie"),n=getApp(),d={201401:"scanPassText",201402:"invalidQrcodeText",201403:"earlyText",201404:"lateText"},v={201401:"b_movie_mdmwivhl_mv",201402:"b_movie_ew577os5_mv"},c=[201405,201406,201410,201411,201407],u=0,m=1,h=2,p={val_cid:"c_movie_vrhyfutb",data:{contentData:{retainCount:-1,scanContent:"马上就扫"},popType:!1,addressInfo:{},popWord:"",tangData:{},errorPage:!1,movieId:"",multipleMovie:!1,multipleMovieBtn:"",leftPoster:"",rightPoster:"",canScan:!1,leftMovieStatus:0,rightMovieStatus:0,movie:{}},onLoad:function(t){var e=this;this.options=t;var i=t.activityId,o=void 0===i?"":i,a=t.movieId,s=void 0===a?0:a;o?(s&&this.loadMovie(s),this.setData({movieId:s,activityId:o},(function(){return e.getTangram()}))):this.setData({errorPage:!0})},onShow:function(){var t=this;this.data.multipleMovie&&n.checkLogin({ignoreLogin:!0,warn:"扫码前请先登录",success:function(){t.getMovieListStatus()}})},getTangram:function(){var t=this,i=this.data.activityId,a=void 0===i?"":i;s.default.db.collection("activity-data").doc(a).get().then((function(i){if(i.data){var a=i.data,s=void 0===a?{}:a,r=t.data.movieId,d=void 0===r?0:r,v=s.data,c=void 0===v?{}:v,u=c.custom,m=void 0===u?{}:u,h=c.common,p=(void 0===h?{}:h).validtime,l=void 0===p?[]:p,g=m.winningRule,f=void 0===g?{}:g,I=m.activityHomePage,y=void 0===I?{}:I,T=m.promptText,D=void 0===T?{}:T,_=null;if(!y.backgroundImg)return void t.setData({errorPage:!0});if(0===y.activityType&&1===f.movieList.length)(_=f.movieList[0].movieId)&&_!==d&&t.setData({movieId:_},(function(){return t.loadMovie()}));else{if(1!==y.activityType||2!==f.movieList.length||!f.movieList[0].movieId||!f.movieList[1].movieId)return void t.setData({errorPage:!0});(_=y.wishMovieId)!==d&&t.setData({movieId:_},(function(){return t.loadMovie()})),t.setData({multipleMovie:!0}),n.checkLogin({ignoreLogin:!0,warn:"扫码前请先登录",success:function(){t.getMovieListStatus()}})}D.earlyText="活动将在"+(0,o.formatDate)(new Date(l[0]),"yyyy-MM-dd")+"开始，请关注哦",D.lateText="活动已经结束啦，下次早点来吧～",m.activityHomePage=y,m.promptText=D,t.setData({tangData:e({},m,{validtime:l})})}else t.setData({errorPage:!0})})).catch((function(e){t.setData({errorPage:!0}),t.reportError(e)}))},getMovieListStatus:function(){var t=this;(0,i.getMovieListStatus)({activityId:this.data.activityId}).then((function(e){var i=e.data;if(e.success&&i&&i.movieList&&2===i.movieList.length){var o=t.data.tangData,a=o.activityHomePage,s=o.winningRule,r=u,n=u,d=!1,v="",c="",p="";i.movieList.forEach((function(t,e){var i=1===t.status?m:3===t.showst||4===t.showst?u:h;0===e?r=i:n=i})),r===u&&n===u||r===h&&n===h?(v=a.notBuyButtonImg,c=r===u?a.leftPosterNoTicketImg:a.leftPosterLookImg,p=n===u?a.rightPosterNoTicketImg:a.rightPosterLookImg):r===m&&n===m?(v=a.buyTwoButtonImg,c=a.leftPosterTicketImg,p=a.rightPosterTicketImg,d=!0):(v=r===m||n===m?a.buyOneButtonImg:a.notBuyButtonImg,c=r===u?a.leftPosterNoTicketImg:r===m?a.leftPosterTicketImg:a.leftPosterLookImg,p=n===u?a.rightPosterNoTicketImg:n===m?a.rightPosterTicketImg:a.rightPosterLookImg,1!==s.movieCombineType||r!==m&&n!==m||(d=!0)),t.setData({multipleMovieBtn:v,leftPoster:c,rightPoster:p,canScan:d,leftMovieStatus:r,rightMovieStatus:n})}else t.setData({errorPage:!0})})).catch((function(e){t.setData({errorPage:!0}),t.reportError(e)}))},wishTap:function(){var t=this;this.stats("b_movie_4to2bkx1_mc");var e=this.data.movieId,i=void 0===e?0:e;i&&n.checkLogin({ignoreLogin:!0,warn:"想看前请先登录",success:function(){(0,r.movieWish)({method:"post",movieId:i,bid:"b_movie_4to2bkx1_mc"}).then((function(e){e.data.id>0&&t.setData({isUnWish:!1})})).catch((function(e){return t.reportError(e)}))}})},loadMovie:function(t){var e=this,i=t||this.data.movieId;i&&(0,r.movie)(i).then((function(t){var o,a=t.wishst,s=t.showst,r=(e.data.activityList,!a);o=[3,4].includes(s)?s:"",t.btn_status=o,e.setData({movieId:i,isUnWish:r,movie:t})})).catch((function(t){e.setData({movieId:""})}))},addressChoose:function(){var t=this;this.stats("b_movie_e0bb1s76_mc");var i=this.data.authorizeAddress;void 0!==i&&i||(this.setData({authorizeAddress:!0}),wx.authorize({scope:"scope.address",success:function(){t.setData({authorizeAddress:!1}),wx.chooseAddress({success:function(i){t.stats("view","b_movie_x3yyjvtq_mv"),t.setData({addressInfo:i,popType:"address",popWord:e({},i,{telNumber:i.telNumber.replace(/(\d{3})\d{4}(\d{4})$/,"$1****$2")})})},complete:function(t){}})},fail:function(e){t.setData({authorizeAddress:!1})}}))},sendAddressHandle:function(){var t=this;this.stats("b_movie_u8uajwpm_mc");var e=this.data,o=e.addressInfo,a=void 0===o?{}:o,s=e.prizeId,r=void 0===s?0:s;if(r){var d=a.provinceName,v=void 0===d?"":d,u=a.cityName,m=void 0===u?"":u,h=a.countyName,p=void 0===h?"":h,l=a.detailInfo,g=void 0===l?"":l,f=a.telNumber,I=void 0===f?"":f,y=a.userName,T=void 0===y?"":y;if(11===I.length){var D={prizeId:r,provinceName:v,cityName:m,districtName:p,detailAddress:g,phone:I,userName:T};(0,i.sendAddress)(D).then((function(e){e.success?(n.goto("/pages/scanRedpacket/success"),t.setData({addressInfo:{},popType:!1,popWord:""})):e.error&&(c.indexOf(e.error.code)>=0?t.toast(e.error.message):t.toast("网络拥挤，请重试~"))})).catch((function(e){t.reportError(e),t.toast("网络拥挤，请重试~")}))}else this.toast("请输入正确的手机号")}else this.toast("活动太火爆了，请您稍后重试～")},handleScanBtn:function(t){var e=this.data,i=e.tangData.winningRule,o=e.multipleMovie,a=e.canScan,s=e.leftMovieStatus,r=e.rightMovieStatus;if(0===i.movieCombineType&&(s===m&&r!==m||s!==m&&r===m)){var d=s===m?i.movieList[1].movieId:i.movieList[0].movieId;n.goto("/pages/movie/movie?movieId="+d)}else o&&!a||this.scan(t)},handleMovieDetail:function(t){var e=t.currentTarget,i=(void 0===e?{}:e).dataset,o=(void 0===i?{}:i).type,a=this.data.tangData,s=null;if("left"===o)s=a.winningRule.movieList[0].movieId;else{if("right"!==o)return;s=a.winningRule.movieList[1].movieId}n.goto("/pages/movie/movie?movieId="+s)},scan:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.currentTarget,o=void 0===e?{}:e,a=o.dataset,s=void 0===a?{}:a,r=s.scanType;"close"===(void 0===r?"open":r)?(this.stats("b_movie_wcly4cfr_mc"),this.setData({popType:""})):this.stats("b_movie_ixs89gxp_mc");var c=this,u=this.data,m=u.activityId,h=u.tangData,p=void 0===h?{}:h,l=p.validtime,g=void 0===l?[]:l,f=p.promptText,I=void 0===f?{}:f;n.checkLogin({ignoreLogin:!0,warn:"扫码前请先登录",success:function(){var t=this;if(2===g.length){if(g[0]>(new Date).getTime())return void this.setData({popType:"fail",popWord:I.earlyText});if(g[1]<(new Date).getTime())return void this.setData({popType:"fail",popWord:I.lateText})}n.wx2promiseify(wx.scanCode).then((function(t){c.loading(!0);var e=t.result;return(0,i.verify)({qrCode:e,cityId:n.$location.city?n.$location.city.id:1,channelId:n.channelId,activityId:m})})).then((function(e){t.loading(!1);var i=e.success,o=e.data,a=void 0===o?{}:o,s=e.error,r=void 0===s?{}:s;i?(t.stats("view","b_movie_ywv90vf4_mv"),c.setData({popType:"success",popWord:I.winText||"恭喜您！中奖了",prizeId:a.prizeId||0})):r&&r.code?Object.keys(d).includes(String(r.code))?(v[r.code]&&c.stats("view",v[r.code]),c.setData({popType:"fail",popWord:I[d[r.code]]})):201400===r.code?(t.stats("view","b_movie_6l1h161m_mv"),c.setData({popType:"unWin",popWord:I.unWinText})):c.toast("网络拥挤，请重试~"):c.toast("网络拥挤，请重试~")})).catch((function(e){t.loading(!1),"scanCode:fail cancel"!==e.errMsg&&(c.reportError(e),c.toast("网络拥挤，请重试~"))}))}})},closePop:function(){this.setData({popType:!1,popWord:""})},onShareAppMessage:function(){var t=this.data,e=t.movieId,i=void 0===e?"":e,a=t.tangData,s=(void 0===a?{}:a).shareModule,r=void 0===s?{}:s,n="pages/scanRedpacket/index?activityId="+this.options.activityId+"&utm_source=user_share";return i&&(n=n+"&movieId="+i),{title:r.shareText||"快来扫码抽奖啦～",path:(0,o.forwardShareURL)(n),imageUrl:r.shareImg||""}}};n.MoviePage(p)}();
},{isPage:true,isComponent:true,currentFile:'pages/scanRedpacket/index.js'});require("pages/scanRedpacket/index.js");$gwx43_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_1 || [];
function gz$gwx43_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'popType']],[[6],[[7],[3,'popType']],[3,'length']]])
Z([3,'closePop'])
Z([3,'pop-cover'])
Z([[2,'==='],[[7],[3,'popType']],[1,'success']])
Z([[8],'popWord',[[7],[3,'popWord']]])
Z([3,'succ-pop'])
Z([[2,'==='],[[7],[3,'popType']],[1,'fail']])
Z(z[4])
Z([3,'fail-pop'])
Z([[2,'==='],[[7],[3,'popType']],[1,'address']])
Z([[9],[[8],'popWord',[[7],[3,'popWord']]],[[8],'prizeId',[[7],[3,'prizeId']]]])
Z([3,'address-pop'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_1=true;
var x=['./pages/scanRedpacket/prizelist.wxml','template/_pop-log.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_1_1()
var h9=e_[x[0]].i
var o0=e_[x[0]].j
_ai(h9,x[1],e_,x[0],1,1)
var cAB=_v()
_(r,cAB)
if(_oz(z,0,e,s,gg)){cAB.wxVkey=1
var oBB=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,3,e,s,gg)){lCB.wxVkey=1
var aDB=_v()
_(lCB,aDB)
var tEB=_oz(z,5,e,s,gg)
var eFB=_gd(x[0],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[0],1,921)
}
else if(_oz(z,6,e,s,gg)){lCB.wxVkey=2
var oHB=_v()
_(lCB,oHB)
var xIB=_oz(z,8,e,s,gg)
var oJB=_gd(x[0],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[0],1,1008)
}
else if(_oz(z,9,e,s,gg)){lCB.wxVkey=3
var cLB=_v()
_(lCB,cLB)
var hMB=_oz(z,11,e,s,gg)
var oNB=_gd(x[0],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[0],1,1098)
}
lCB.wxXCkey=1
_(cAB,oBB)
}
_ic(x[2],e_,x[0],e,s,r,gg);
cAB.wxXCkey=1
h9.pop()
o0.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/scanRedpacket/prizelist.wxml'] = [$gwx43_XC_1, './pages/scanRedpacket/prizelist.wxml'];else __wxAppCode__['pages/scanRedpacket/prizelist.wxml'] = $gwx43_XC_1( './pages/scanRedpacket/prizelist.wxml' );
	;__wxRoute = "pages/scanRedpacket/prizelist";__wxRouteBegin = true;__wxAppCurrentFile__="pages/scanRedpacket/prizelist.js";define("pages/scanRedpacket/prizelist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var s=arguments[t];for(var a in s)Object.prototype.hasOwnProperty.call(s,a)&&(e[a]=s[a])}return e},t=require("./scripts/api"),s=getApp(),a={val_cid:"c_movie_1a2b7w8q",data:{popType:!1,addressInfo:{},popWord:"",prizeId:0,prizeList:[],errorPage:!1},onLoad:function(){},onShow:function(){this.getPrizeListHandle()},getPrizeListHandle:function(){var e=this;(0,t.getPrizeList)().then((function(t){t.success?e.setData({prizeList:t.data}):e.setData({errorPage:!0})})).catch((function(t){e.reportError(t),e.setData({errorPage:!0})}))},closePop:function(){this.setData({popType:!1,popWord:""})},hadSubmit:function(){this.stats("b_movie_ubmbv2es_mc"),this.toast("信息已提交，请耐心等待物流～")},addressChoose:function(){var t=this,s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.stats("b_movie_af8hr3bf_mc");var a=s.currentTarget,o=void 0===a?{}:a,i=o.dataset,r=void 0===i?{}:i,d=r.prizeid,n=void 0===d?0:d;if(n){var c=this.data.authorizeAddress;void 0!==c&&c||(this.setData({authorizeAddress:!0}),wx.authorize({scope:"scope.address",success:function(){t.setData({authorizeAddress:!1}),wx.chooseAddress({success:function(s){t.setData({prizeId:n,addressInfo:s,popType:"address",popWord:e({},s,{telNumber:s.telNumber.replace(/(\d{3})\d{4}(\d{4})$/,"$1****$2")})})},complete:function(e){}})},fail:function(e){t.setData({authorizeAddress:!1})}}))}else this.toast("网络拥挤，请重试~")},sendAddressHandle:function(){var e=this,a=this.data,o=a.addressInfo,i=void 0===o?{}:o,r=a.prizeId,d=void 0===r?0:r;if(d){var n=i.provinceName,c=void 0===n?"":n,p=i.cityName,u=void 0===p?"":p,h=i.countyName,v=void 0===h?"":h,f=i.detailInfo,l=void 0===f?"":f,m=i.telNumber,z=void 0===m?"":m,g=i.userName,b=void 0===g?"":g;if(11===z.length){var N={prizeId:d,provinceName:c,cityName:u,districtName:v,detailAddress:l,phone:z,userName:b};(0,t.sendAddress)(N).then((function(t){t.success?(s.goto("/pages/scanRedpacket/success"),e.getPrizeListHandle(),e.setData({addressInfo:{},popType:!1,popWord:"",prizeId:0})):e.toast("网络拥挤，请重试~")})).catch((function(t){e.reportError(t),e.toast("网络拥挤，请重试~")}))}else this.toast("请输入正确的手机号")}else this.toast("网络拥挤，请重试~")}};s.MoviePage(a)}();
},{isPage:true,isComponent:true,currentFile:'pages/scanRedpacket/prizelist.js'});require("pages/scanRedpacket/prizelist.js");$gwx43_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_2 || [];
function gz$gwx43_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movieBaseCard'])
Z([[6],[[7],[3,'movie']],[3,'img']])
Z([[2,'?:'],[[6],[[7],[3,'movie']],[3,'id']],[1,'onTapNavi'],[1,'doNothing']])
Z([3,'movie-content'])
Z([a,[3,'/pages/movie/movie?movieId\x3d'],[[6],[[7],[3,'movie']],[3,'id']],[3,'\x26preImg\x3d'],z[1],[3,'\x26preName\x3d'],[[6],[[7],[3,'movie']],[3,'nm']]])
Z([[2,'&&'],[[7],[3,'movie']],[[6],[[7],[3,'movie']],[3,'img']]])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'movie']],[3,'nm']],[[6],[[7],[3,'movie']],[3,'enm']]],[[6],[[7],[3,'movie']],[3,'img']]])
Z([[2,'&&'],[[6],[[7],[3,'movie']],[3,'src']],[[6],[[7],[3,'movie']],[3,'dur']]])
Z([[2,'==='],[[7],[3,'templateType']],[1,'movie-card']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'buy_bid',[[7],[3,'buy_bid']]]],[[8],'btn_status',[[6],[[7],[3,'movie']],[3,'btn_status']]]],[[8],'isUnWish',[[7],[3,'isUnWish']]]],[[8],'wishTap',[1,'wishTap']]],[[8],'cancelWishTap',[1,'cancelWishTap']]])
Z(z[0])
Z([[2,'==='],[[7],[3,'templateType']],[1,'submovie-card']])
Z([[2,'&&'],[[7],[3,'movie']],[[2,'>'],[[6],[[7],[3,'movie']],[3,'id']],[1,0]]])
Z([[9],[[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isUnWish',[[7],[3,'isUnWish']]]],[[8],'wishTap',[1,'wishAndSubscribe']]],[[8],'isTips',[1,true]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_2=true;
var x=['./pages/scanRedpacket/sub-package/components/movie-card/index.wxml'];d_[x[0]]={}
d_[x[0]]["movieBaseCard"]=function(e,s,r,gg){
var z=gz$gwx43_XC_2_1()
var b=x[0]+':movieBaseCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/scanRedpacket/sub-package/components/movie-card/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtap',2,'class',1,'data-url',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,5,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,6,e,s,gg)){fE.wxVkey=1
var cF=_v()
_(fE,cF)
if(_oz(z,7,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_2_1()
var lQB=_n('view')
var aRB=_v()
_(lQB,aRB)
if(_oz(z,8,e,s,gg)){aRB.wxVkey=1
var eTB=_v()
_(aRB,eTB)
var bUB=_oz(z,10,e,s,gg)
var oVB=_gd(x[0],bUB,e_,d_)
if(oVB){
var xWB=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
eTB.wxXCkey=3
oVB(xWB,xWB,eTB,gg)
gg.f=cur_globalf
}
else _w(bUB,x[0],1,1700)
}
var tSB=_v()
_(lQB,tSB)
if(_oz(z,11,e,s,gg)){tSB.wxVkey=1
var oXB=_v()
_(tSB,oXB)
if(_oz(z,12,e,s,gg)){oXB.wxVkey=1
var fYB=_v()
_(oXB,fYB)
var cZB=_oz(z,14,e,s,gg)
var h1B=_gd(x[0],cZB,e_,d_)
if(h1B){
var o2B=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
fYB.wxXCkey=3
h1B(o2B,o2B,fYB,gg)
gg.f=cur_globalf
}
else _w(cZB,x[0],1,2317)
}
oXB.wxXCkey=1
}
aRB.wxXCkey=1
tSB.wxXCkey=1
_(r,lQB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/scanRedpacket/sub-package/components/movie-card/index.wxml'] = [$gwx43_XC_2, './pages/scanRedpacket/sub-package/components/movie-card/index.wxml'];else __wxAppCode__['pages/scanRedpacket/sub-package/components/movie-card/index.wxml'] = $gwx43_XC_2( './pages/scanRedpacket/sub-package/components/movie-card/index.wxml' );
	;__wxRoute = "pages/scanRedpacket/sub-package/components/movie-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/scanRedpacket/sub-package/components/movie-card/index.js";define("pages/scanRedpacket/sub-package/components/movie-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{templateType:{type:String,value:"movie-card"},movie:{type:Object,value:{}},isUnWish:{type:Boolean,value:!0}},attached:function(){},methods:{wishTap:function(){this.triggerEvent("wishTap")},wishAndSubscribe:function(){this.triggerEvent("wishAndSubTap")},cancelWishTap:function(){wx.hideToast(),wx.showToast({title:"已想看，不能再点啦～",icon:"none",duration:1e3})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/scanRedpacket/sub-package/components/movie-card/index.js'});require("pages/scanRedpacket/sub-package/components/movie-card/index.js");$gwx43_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_3 || [];
function gz$gwx43_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_3=true;
var x=['./pages/scanRedpacket/success.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_3_1()
var o4B=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
o4B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/scanRedpacket/success.wxml'] = [$gwx43_XC_3, './pages/scanRedpacket/success.wxml'];else __wxAppCode__['pages/scanRedpacket/success.wxml'] = $gwx43_XC_3( './pages/scanRedpacket/success.wxml' );
	;__wxRoute = "pages/scanRedpacket/success";__wxRouteBegin = true;__wxAppCurrentFile__="pages/scanRedpacket/success.js";define("pages/scanRedpacket/success.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MoviePage({val_cid:"c_movie_y1v80adg"})}();
},{isPage:true,isComponent:true,currentFile:'pages/scanRedpacket/success.js'});require("pages/scanRedpacket/success.js");