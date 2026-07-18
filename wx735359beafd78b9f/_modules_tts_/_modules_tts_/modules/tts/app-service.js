var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['modules/tts/components/ui-toast/ui-toast.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/tts/pages/fillform/fillform.json'] = {"navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationBarTitleText":"完善信息","backgroundColor":"#eeeeee","backgroundTextStyle":"light","disableScroll":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/tts/pages/index/index.json'] = {"navigationStyle":"custom","navigationBarTitleText":"","navigationBarTextStyle":"white","navigationBarBackgroundColor":"#3f84ff","backgroundColor":"#fff","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/tts/pages/record/record.json'] = {"navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationBarTitleText":"录制中","backgroundColor":"#eeeeee","backgroundTextStyle":"light","disableScroll":true,"usingComponents":{"ui-toast":"../../components/ui-toast/ui-toast","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/tts/pages/recordtips/recordtips.json'] = {"navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationBarTitleText":"录制注意事项","backgroundColor":"#eeeeee","backgroundTextStyle":"light","disableScroll":true,"usingComponents":{"ui-toast":"../../components/ui-toast/ui-toast","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/tts/pages/selecttone/selecttone.json'] = {"navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationBarTitleText":"选择音色","backgroundColor":"#eeeeee","backgroundTextStyle":"light","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/tts/pages/ttslist/ttslist.json'] = {"navigationBarTitleText":"声音自制","usingComponents":{"modal":"../../../trails/components/modal/modal","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"},"componentPlaceholder":{"modal":"view"}};
		__wxAppCode__['modules/tts/pages/ttsrules/ttsrules.json'] = {"navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationBarTitleText":"定制语音包规则","backgroundColor":"#eeeeee","backgroundTextStyle":"light","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20 || [];
__WXML_GLOBAL__.ops_set.$gwx20=z;
__WXML_GLOBAL__.ops_init.$gwx20=true;
var nv_require=function(){var nnm={"p_./modules/tts/logic/filter.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./modules/tts/logic/filter.wxs'] = nv_require("p_./modules/tts/logic/filter.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_isSubStr = (function (nv_arr,nv_searchStr){if (nv_arr && nv_arr.nv_length > 0){return(nv_arr.nv_indexOf(nv_searchStr) > -1)};return(false)});nv_module.nv_exports = ({nv_isSubStr:nv_isSubStr,});return nv_module.nv_exports;}

f_['./modules/tts/pages/record/record.wxml']={};
f_['./modules/tts/pages/record/record.wxml']['utils'] =f_['./modules/tts/logic/filter.wxs'] || nv_require("p_./modules/tts/logic/filter.wxs");
f_['./modules/tts/pages/record/record.wxml']['utils']();

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx20();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/tts/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=c(require("../../../@babel/runtime/regenerator")),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../@babel/runtime/helpers/createClass"),u=c(require("./Model"));function c(e){return e&&e.__esModule?e:{default:e}}var s=getApp({allowDefault:!0});(exports.default=function(){function c(){n(this,c)}var o,i,f,l,d,p,h,v,m,k,w,y,x;return a(c,null,[{key:"isIpx",value:function(){var e=this.platform.getSystemInfoSync().model;return e.search("iPhone X")>-1||e.search("unknown<iPhone")>-1}},{key:"getUserId",value:(x=r(t.default.mark((function e(){var r,n;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,s.tms.getLoginInfo();case 2:return r=e.sent,n=r.userId,e.abrupt("return",n);case 5:case"end":return e.stop()}}),e)}))),function(){return x.apply(this,arguments)})},{key:"getCarList",value:function(){return s.tms.getCarManager().getCarList()}},{key:"getModelName",value:(y=r(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getUserId().then((function(e){return s.tms.md5(e+(new Date).getTime()).substr(0,15)})).then((function(e){return e}));case 2:return e.abrupt("return",e.sent);case 3:case"end":return e.stop()}}),e,this)}))),function(){return y.apply(this,arguments)})},{key:"getLists",value:(w=r(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.abrupt("return",u.default.getLists().then((function(e){return e})));case 4:throw e.prev=4,e.t0=e.catch(0),new Error(e.t0);case 7:case"end":return e.stop()}}),e,null,[[0,4]])}))),function(){return w.apply(this,arguments)})},{key:"deleteAudio",value:(k=r(t.default.mark((function e(r){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.abrupt("return",u.default.deleteAudio({taskid:r}).then((function(e){return e})));case 4:throw e.prev=4,e.t0=e.catch(0),new Error(e.t0);case 7:case"end":return e.stop()}}),e,null,[[0,4]])}))),function(e){return k.apply(this,arguments)})},{key:"editName",value:(m=r(t.default.mark((function e(r,n){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.abrupt("return",u.default.editName({taskid:r,name:n}).then((function(e){return e})));case 4:throw e.prev=4,e.t0=e.catch(0),new Error(e.t0);case 7:case"end":return e.stop()}}),e,null,[[0,4]])}))),function(e,t){return m.apply(this,arguments)})},{key:"addAudio",value:(v=r(t.default.mark((function e(r,n,a){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.abrupt("return",u.default.addAudio({taskid:r,name:n,timbre:a}).then((function(e){return e})));case 4:throw e.prev=4,e.t0=e.catch(0),new Error(e.t0);case 7:case"end":return e.stop()}}),e,null,[[0,4]])}))),function(e,t,r){return v.apply(this,arguments)})},{key:"checkNickname",value:(h=r(t.default.mark((function e(r){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.abrupt("return",u.default.checkNickname({name:r}).then((function(e){return e})));case 4:throw e.prev=4,e.t0=e.catch(0),new Error(e.t0);case 7:case"end":return e.stop()}}),e,null,[[0,4]])}))),function(e){return h.apply(this,arguments)})},{key:"createTask",value:(p=r(t.default.mark((function e(){var r,n,a,c,s,o=arguments;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=o.length>0&&void 0!==o[0]?o[0]:"",n=o.length>1?o[1]:void 0,a=o.length>2?o[2]:void 0,e.prev=3,e.next=6,this.getModelName().then((function(e){return e}));case 6:return c=e.sent,s={wecarId:n,header:{},payload:{interface:0,request:{model_name:c,task_type:r,callback_url:a}}},e.abrupt("return",u.default.createTask(s).then((function(e){return e})));case 11:throw e.prev=11,e.t0=e.catch(3),new Error(e.t0);case 14:case"end":return e.stop()}}),e,this,[[3,11]])}))),function(){return p.apply(this,arguments)})},{key:"authRecord",value:function(){return new Promise((function(e,t){wx.getSetting({success:function(r){r.authSetting["scope.record"]?e("录音已授权"):wx.showModal({title:"",content:"您未授权获取录音权限，请开启录音功能，完成授权，谢谢！",cancelText:"暂不授权",confirmText:"去授权",confirmColor:"#4875fd",success:function(r){r.confirm?wx.openSetting({success:function(r){r.authSetting["scope.record"]?e("录音已授权"):t("录音未授权")}}):t("录音未授权")}})}})}))}},{key:"recordEnvAudio",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:8e3,r={duration:t,format:"mp3",sampleRate:16e3,numberOfChannels:1,encodeBitRate:64e3};return e.start(r),new Promise((function(t,r){e.onStop((function(e){return t(e)})),e.onError((function(e){return r(e)}))}))}},{key:"getBase64",value:function(e){return new Promise((function(t,r){try{wx.getFileSystemManager().saveFile({tempFilePath:e,success:function(e){var n=e.savedFilePath;wx.getFileSystemManager().readFile({encoding:"base64",filePath:n,success:function(e){return t({data:e.data,local:n})},fail:function(e){return r(e)}})}})}catch(e){throw new Error(e)}}))}},{key:"checkEnvAudio",value:(d=r(t.default.mark((function e(r,n){var a;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a={header:{},payload:{interface:1,request:{data:n,taskid:r,index:0,format:2,index_end:!0,sample_rate:16e3}}},e.next=3,u.default.checkEnv(a).then((function(e){return e.resData}));case 3:return e.abrupt("return",e.sent);case 4:case"end":return e.stop()}}),e)}))),function(e,t){return d.apply(this,arguments)})},{key:"getInfo",value:(l=r(t.default.mark((function e(r){var n;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={header:{},payload:{interface:2,request:{taskid:r}}},e.next=3,u.default.getInfo(n).then((function(e){return e.resData}));case 3:return e.abrupt("return",e.sent);case 4:case"end":return e.stop()}}),e)}))),function(e){return l.apply(this,arguments)})},{key:"checkAudio",value:(f=r(t.default.mark((function r(n){var a,c,s,o,i;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e({},n),c=a.taskId,s=a.textId,o=a.data,i={header:{},payload:{interface:3,request:{data:o,index:0,format:2,taskid:c,textid:s,index_end:!0,sample_rate:16e3}}},t.next=4,u.default.checkAudio(i).then((function(e){return null==e?void 0:e.resData}));case 4:return t.abrupt("return",t.sent);case 5:case"end":return t.stop()}}),r)}))),function(e){return f.apply(this,arguments)})},{key:"uploadAudio",value:(i=r(t.default.mark((function e(r){var n;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={header:{},payload:{interface:4,request:{taskid:r}}},e.next=3,u.default.uploadAudio(n).then((function(e){return e}));case 3:return e.abrupt("return",e.sent);case 4:case"end":return e.stop()}}),e)}))),function(e){return i.apply(this,arguments)})},{key:"getAudioStatus",value:(o=r(t.default.mark((function e(r){var n;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={header:{},payload:{interface:5,request:{taskid:r}}},e.next=3,u.default.getAudioStatus(n).then((function(e){return e.resData}));case 3:return e.abrupt("return",e.sent);case 4:case"end":return e.stop()}}),e)}))),function(e){return o.apply(this,arguments)})}]),c}()).platform=u.default.platform;
},{isPage:false,isComponent:false,currentFile:'modules/tts/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/tts/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,r=(e=require("../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../@babel/runtime/helpers/objectSpread2"),u=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../@babel/runtime/helpers/createClass");var c=getApp({allowDefault:!0});exports.default=function(){function e(){n(this,e)}var l,o,i,s,d,f;return a(e,null,[{key:"callCloudFunc",value:function(e){var r=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return c.tms.callCloudFunc("ttsrecord",e,r).then((function(e){var r=e.result;return 0!==r.errCode?Promise.reject(r):Promise.resolve(r)})).catch((function(e){Promise.reject(e)}))}},{key:"createTask",value:(f=u(r.default.mark((function u(n){return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.abrupt("return",e.callCloudFunc(t({$url:"tts/audio/createtask"},n),!0));case 1:case"end":return r.stop()}}),u)}))),function(e){return f.apply(this,arguments)})},{key:"checkEnv",value:function(r){return e.callCloudFunc(t({$url:"tts/audio/checkenv"},r),!1)}},{key:"getInfo",value:function(r){return e.callCloudFunc(t({$url:"tts/audio/getinfo"},r),!1)}},{key:"checkAudio",value:function(r){return e.callCloudFunc(t({$url:"tts/audio/checkaudio"},r),!1)}},{key:"getLists",value:(d=u(r.default.mark((function u(n){return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.abrupt("return",e.callCloudFunc(t({$url:"/getlist"},n),!0));case 1:case"end":return r.stop()}}),u)}))),function(e){return d.apply(this,arguments)})},{key:"deleteAudio",value:(s=u(r.default.mark((function u(n){return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.abrupt("return",e.callCloudFunc(t({$url:"/delete"},n),!0));case 1:case"end":return r.stop()}}),u)}))),function(e){return s.apply(this,arguments)})},{key:"editName",value:(i=u(r.default.mark((function u(n){return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.abrupt("return",e.callCloudFunc(t({$url:"/editname"},n),!0));case 1:case"end":return r.stop()}}),u)}))),function(e){return i.apply(this,arguments)})},{key:"addAudio",value:(o=u(r.default.mark((function u(n){return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.abrupt("return",e.callCloudFunc(t({$url:"/addaudio"},n),!0));case 1:case"end":return r.stop()}}),u)}))),function(e){return o.apply(this,arguments)})},{key:"checkNickname",value:(l=u(r.default.mark((function u(n){return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.abrupt("return",e.callCloudFunc(t({$url:"/checknickname"},n),!0));case 1:case"end":return r.stop()}}),u)}))),function(e){return l.apply(this,arguments)})}]),e}();
},{isPage:false,isComponent:false,currentFile:'modules/tts/logic/Model.js'});$gwx20_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_0 || [];
function gz$gwx20_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'weui-toast'])
Z([a,[3,'width:'],[[7],[3,'width']],[3,'height:'],[[7],[3,'height']]])
Z([[2,'==='],[[7],[3,'type']],[1,'success']])
Z([[2,'==='],[[7],[3,'type']],[1,'fail']])
Z([[2,'==='],[[7],[3,'type']],[1,'loading']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_0=true;
var x=['./modules/tts/components/ui-toast/ui-toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tts/components/ui-toast/ui-toast.wxml'] = [$gwx20_XC_0, './modules/tts/components/ui-toast/ui-toast.wxml'];else __wxAppCode__['modules/tts/components/ui-toast/ui-toast.wxml'] = $gwx20_XC_0( './modules/tts/components/ui-toast/ui-toast.wxml' );
	;__wxRoute = "modules/tts/components/ui-toast/ui-toast";__wxRouteBegin = true;__wxAppCurrentFile__="modules/tts/components/ui-toast/ui-toast.js";define("modules/tts/components/ui-toast/ui-toast.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{hideshow:!1,hideLoading:!1},properties:{show:{type:Boolean,value:!1,observer:function(t){t||this.hideshow}},width:{type:String,value:"240rpx;"},height:{type:String,value:"240rpx;"},type:{type:String,value:""},title:{type:String,value:""}},openshow:function(){this.setData({show:!0})},hideshow:function(){var t=this;setTimeout((function(){t.setData({hideshow:!0}),setTimeout((function(){t.setData({show:!1,hideshow:!1})}),300)}),300)},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"ui-toast"});
},{isPage:false,isComponent:true,currentFile:'modules/tts/components/ui-toast/ui-toast.js'});require("modules/tts/components/ui-toast/ui-toast.js");$gwx20_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_1 || [];
function gz$gwx20_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'pages-container fillform'])
Z([[2,'>'],[[6],[[7],[3,'audioName']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_1=true;
var x=['./modules/tts/pages/fillform/fillform.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_1_1()
var oH=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,2,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tts/pages/fillform/fillform.wxml'] = [$gwx20_XC_1, './modules/tts/pages/fillform/fillform.wxml'];else __wxAppCode__['modules/tts/pages/fillform/fillform.wxml'] = $gwx20_XC_1( './modules/tts/pages/fillform/fillform.wxml' );
	;__wxRoute = "modules/tts/pages/fillform/fillform";__wxRouteBegin = true;__wxAppCurrentFile__="modules/tts/pages/fillform/fillform.js";define("modules/tts/pages/fillform/fillform.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=n(require("../../../../@babel/runtime/regenerator")),e=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("../../logic/Controller"));function n(t){return t&&t.__esModule?t:{default:t}}var o={boy:1,man:3,girl:0,woman:2};Page({data:{focus:!0,audioName:"",taskId:"",btnText:"上传定制语音包",type:null,toneValue:""},onShow:function(){var t=getCurrentPages(),e=t[t.length-1].options,a=e.type,n=e.name,i=e.taskId,u=e.toneValue;this.enterByType(a,n,i,o[u])},enterByType:function(t,e,a,n){switch(t){case"add":this.setNavbar("完善信息"),this.setData({type:t,btnText:"上传定制语音包",taskId:a,toneValue:n}),wx.showToast({title:"语音已录制完毕",icon:"none"});break;case"edit":this.setNavbar("修改信息"),this.setData({type:t,taskId:a,audioName:e,btnText:"保存修改"});break;default:throw new Error("type不能为空!from = fucntion enterByType(type){...}")}},setNavbar:function(t){wx.setNavigationBarTitle({title:t})},changInputValue:function(t){var e=t.detail.value;this.setData({audioName:this.filterEmoji(e.trim())})},clearInputValue:function(){this.setData({audioName:""})},validateAudioName:function(){return 0!==this.data.audioName.length||(wx.showToast({title:"请输入语音包名称",icon:"none",image:"",duration:1500,mask:!1}),!1)},uploadAudioPackage:function(){var t=this;this.validateAudioName()&&this.checkName().then((function(e){e||("edit"===t.data.type?t.editName():"add"===t.data.type?t.uploadAudio():wx.showToast({title:"系统异常",icon:"none"}))}))},editName:function(){wx.showLoading({title:"修改中..."}),a.default.editName(this.data.taskId,this.data.audioName).then((function(t){if(wx.hideLoading(),0!==t.errCode)wx.showToast({title:"修改失败,请稍后重试",icon:"none"});else{var e=t.resData,a=e.stats,n=e.errMsg;a&&a.updated?(wx.showToast({title:"修改成功",mask:!1}),setTimeout((function(){wx.navigateBack({delta:1})}),1e3)):wx.showToast({title:n,icon:"none"})}})).catch((function(){wx.hideLoading(),wx.showToast({title:"系统错误，请重试!",icon:"none"})}))},uploadAudio:function(){wx.showLoading({title:"上传中..."}),a.default.addAudio(this.data.taskId,this.data.audioName,this.data.toneValue).then((function(t){wx.hideLoading();var e=t.resData.stats,a=t.resData;if(wx.getStorageSync("ttsRecording")&&wx.removeStorageSync("ttsRecording"),e&&e.updated)wx.showToast({title:"上传成功",mask:!1}),setTimeout((function(){wx.reLaunch({url:"/modules/tts/pages/ttslist/ttslist"})}),1e3);else if(a&&a.errMsg&&"collection.add:ok"===a.errMsg)wx.showToast({title:"上传成功",mask:!1}),setTimeout((function(){wx.reLaunch({url:"/modules/tts/pages/ttslist/ttslist"})}),1e3);else{var n=t.resData.payload.response.msg;wx.showToast({title:n,icon:"none"})}}))},checkName:function(){var n=this;return e(t.default.mark((function e(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.checkNickname(n.data.audioName).then((function(t){if(0===t.errCode)return"1"===t.resData&&(wx.showToast({title:"名称已使用，换一个吧",icon:"none"}),!0);wx.showToast({title:"请稍后重试！",icon:"none"})})).catch((function(){wx.hideLoading(),wx.showToast({title:"系统错误，请重试!",icon:"none"})}));case 2:return t.abrupt("return",t.sent);case 3:case"end":return t.stop()}}),e)})))()},filterEmoji:function(t){return t.replace(/[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF][\u200D|\uFE0F]|[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF]|[0-9|*|#]\uFE0F\u20E3|[0-9|#]\u20E3|[\u203C-\u3299]\uFE0F\u200D|[\u203C-\u3299]\uFE0F|[\u2122-\u2B55]|\u303D|[\\A9|\\AE]\u3030|\uA9|\uAE|\u3030/gi,"")},tmsAutoReport:!0,tmsReportEvents:[{name:"changInputValue",type:"bind:input"},{name:"clearInputValue",type:"bind:tap"},{name:"uploadAudioPackage",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/tts/pages/fillform/fillform.js'});require("modules/tts/pages/fillform/fillform.js");$gwx20_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_2 || [];
function gz$gwx20_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#3f84ff'])
Z([1,true])
Z([3,'#fff'])
Z([[7],[3,'showNavBack']])
Z([3,'onReportPageTouch'])
Z([3,'navBack'])
Z([3,'nav-back'])
Z([3,'back-btn'])
Z(z[2])
Z([3,'left'])
Z([3,'36rpx'])
Z([3,'4rpx'])
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_2=true;
var x=['./modules/tts/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_2_1()
var aL=_mz(z,'tms-navbar',['backgroundColor',0,'customBackBtn',1,'frontColor',1],[],e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,3,e,s,gg)){tM.wxVkey=1
var eN=_mz(z,'view',['bind:touchstart',4,'bindtap',1,'class',2,'slot',3],[],e,s,gg)
var bO=_mz(z,'tms-arrow',['color',8,'direction',1,'size',2,'width',3],[],e,s,gg)
_(eN,bO)
_(tM,eN)
}
tM.wxXCkey=1
tM.wxXCkey=3
_(r,aL)
var lK=_v()
_(r,lK)
if(_oz(z,12,e,s,gg)){lK.wxVkey=1
}
var oP=_n('protocol-modal')
_(r,oP)
lK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tts/pages/index/index.wxml'] = [$gwx20_XC_2, './modules/tts/pages/index/index.wxml'];else __wxAppCode__['modules/tts/pages/index/index.wxml'] = $gwx20_XC_2( './modules/tts/pages/index/index.wxml' );
	;__wxRoute = "modules/tts/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/tts/pages/index/index.js";define("modules/tts/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=r(require("../../../../@babel/runtime/regenerator")),e=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=r(require("../../logic/Controller"));function r(t){return t&&t.__esModule?t:{default:t}}var n="/modules/car/index/index",o="/modules/tts/pages/ttslist/ttslist";Page({data:{wecarId:"",btnLock:!0,showNavBack:!1,tips:"",isShow:!1},onShow:function(){var r=this;return e(t.default.mark((function e(){var n,o,s;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=getCurrentPages(),o=n[n.length-1],s=o.options,t.next=5,a.default.getCarList().then((function(t){t.some((function(t){return t.wecarId===s.wecarId}))||r.setData({isShow:!0,tips:"车辆信息不正确"})}));case 5:if(!s.userId){t.next=8;break}return t.next=8,a.default.getUserId().then((function(t){t!==s.userId&&r.setData({isShow:!0,tips:"用户信息不正确"})}));case 8:r.setData({btnLock:!0,wecarId:s.wecarId});case 9:case"end":return t.stop()}}),e)})))()},customizeLater:function(){wx.navigateTo({url:"".concat(n)})},customizeNow:function(){this.data.btnLock&&(this.setData({btnLock:!1}),wx.navigateTo({url:"".concat(o,"?wecarId=").concat(this.data.wecarId)}))},catchTouchMove:function(){return!0},tmsAutoReport:!0,tmsReportEvents:[{name:"customizeLater",type:"bind:tap"},{name:"customizeNow",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/tts/pages/index/index.js'});require("modules/tts/pages/index/index.js");$gwx20_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_3 || [];
function gz$gwx20_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'pages-container record-container'])
Z([3,'footer-btngroup'])
Z([[2,'==='],[[7],[3,'recordStatus']],[[2,'-'],[1,2]]])
Z([[2,'!'],[[7],[3,'isRecording']]])
Z([[7],[3,'isRecording']])
Z(z[3])
Z([3,'toast'])
Z([[7],[3,'toastHeight']])
Z([[7],[3,'showToast']])
Z([[7],[3,'toastTitle']])
Z([[7],[3,'toastType']])
Z([[7],[3,'toastWidth']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_3=true;
var x=['./modules/tts/pages/record/record.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_3_1()
var oR=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var fS=_n('view')
_rz(z,fS,'class',2,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,3,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(fS,hU)
if(_oz(z,4,e,s,gg)){hU.wxVkey=1
}
var oV=_v()
_(fS,oV)
if(_oz(z,5,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(fS,cW)
if(_oz(z,6,e,s,gg)){cW.wxVkey=1
}
cT.wxXCkey=1
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
_(oR,fS)
var oX=_mz(z,'ui-toast',['class',7,'height',1,'show',2,'title',3,'type',4,'width',5],[],e,s,gg)
_(oR,oX)
_(r,oR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tts/pages/record/record.wxml'] = [$gwx20_XC_3, './modules/tts/pages/record/record.wxml'];else __wxAppCode__['modules/tts/pages/record/record.wxml'] = $gwx20_XC_3( './modules/tts/pages/record/record.wxml' );
	;__wxRoute = "modules/tts/pages/record/record";__wxRouteBegin = true;__wxAppCurrentFile__="modules/tts/pages/record/record.js";define("modules/tts/pages/record/record.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=n(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=n(require("../../logic/Controller"));function n(t){return t&&t.__esModule?t:{default:t}}var r=wx.getRecorderManager(),i=wx.createInnerAudioContext();Page({data:{showToast:!1,toastType:"",toastTitle:"",toastWidth:"428rpx;",toastHeight:"252rpx;",text:"",taskId:"",textId:"",currCount:1,totalSize:20,toneValue:"",recordUrl:"",recordAnimData:null,playInfoAudioBg:"icon-voice_h.png",audioUrl:"",recordLoadDone:!1,isAutoRead:!1,isRecording:!1,recordErrMsg:"",recordErrIndex:[],recordStatus:"",enableGoNext:!1,recordEnded:!1,audioLock:!1},customData:{buttonLock:!1,TalkTimer:null,recordingTimer:null},onLoad:function(t){var n=this;return a(e.default.mark((function a(){var r,i,s,c,d,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n.setData({taskId:t.taskId,toneValue:t.toneValue}),n.innerAudioContextListener(),n.recordEventListener(),e.next=5,o.default.getInfo(n.data.taskId).then((function(t){return t.payload.response}));case 5:r=e.sent,i=r.text,s=r.textid,c=r.text_status,d=r.audio_url,n.setData({text:i,audioUrl:d,textId:s,textStatus:c}),n.autoPlayAudio(),(u=wx.getStorageSync("ttsRecording"))&&n.setData({currCount:u});case 11:case"end":return e.stop()}}),a)})))()},onShow:function(){this.setData({recordEnded:!1})},handleAudio:function(t){var e=this;try{if(this.customData.buttonLock)return;switch(this.customData.buttonLock=!0,t.currentTarget.dataset.type){case"start":this.setData({isRecording:!0},(function(){e.recordAudio(),e.creatCycleAnimation(!0),e.customData.buttonLock=!1}));break;case"stop":this.setData({isRecording:!1},(function(){e.stopRecord(),e.creatCycleAnimation(!1),e.customData.buttonLock=!1})),clearInterval(this.customData.recordingTimer);break;default:throw this.customData.buttonLock=!1,this.setData({isRecording:!1}),new Error("type不能为空！")}}catch(t){throw new Error(t)}},entryNextAudio:function(){var t=this;return a(e.default.mark((function a(){var n,r,i,s,c,d;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.data.currCount!==t.data.totalSize){e.next=3;break}return wx.navigateTo({url:"/modules/tts/pages/fillform/fillform?type=add&taskId=".concat(t.data.taskId,"&toneValue=").concat(t.data.toneValue)}),e.abrupt("return",!1);case 3:return n=t.data.currCount,n+=1,e.next=7,o.default.getInfo(t.data.taskId).then((function(t){return t.payload.response}));case 7:r=e.sent,i=r.text,s=r.textid,c=r.text_status,d=r.audio_url,t.setData({currCount:n,text:i,audioUrl:d,textId:s,textStatus:c},(function(){t.autoPlayAudio()})),wx.setStorageSync("ttsRecording",n);case 11:case"end":return e.stop()}}),a)})))()},switchAutoRead:function(){var t=this;this.setData({isAutoRead:!this.data.isAutoRead},(function(){wx.setStorageSync("ifAutoRead",t.data.isAutoRead)}))},creatCycleAnimation:function(){var t=this,e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],a=wx.createAnimation({duration:600,timingFunction:"ease-in-out"}),o=!0;this.customData.recordingTimer=setInterval((function(){e||clearInterval(t.customData.recordingTimer),o?(a.backgroundColor("#ff3400").step(),o=!o):(a.backgroundColor("#c42901").step(),o=!o),t.setData({recordAnimData:a.export()})}),600)},creatAnimationTalk:function(){var t=this,e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],a=["icon-voice_h.png","icon-voice_m.png","icon-voice_l.png"],o=a.length;e?this.customData.TalkTimer=setInterval((function(){o<=3&&(t.setData({playInfoAudioBg:a[o-1]}),o-=1),0===o&&(o=3)}),300):this.customData.TalkTimer&&(this.setData({playInfoAudioBg:a[0]}),clearInterval(this.customData.TalkTimer))},autoPlayAudio:function(){var t=this,e=wx.getStorageSync("ifAutoRead"),a=!!Boolean(e)&&Boolean(e);this.setData({isAutoRead:a},(function(){if(t.data.isAutoRead){if(t.data.audioLock)return void wx.showToast({icon:"none",title:"音频播放中"});t.creatAnimationTalk(!0),i.src=t.data.audioUrl,i.autoplay=!0,t.setData({audioLock:!0})}}))},playInfoAudio:function(){if(this.data.isRecording)return wx.showToast({icon:"none",title:"音频录制中，稍后再试"}),!1;this.data.audioLock?wx.showToast({icon:"none",title:"音频播放中"}):(this.creatAnimationTalk(!0),i.src=this.data.audioUrl,i.play(),this.setData({audioLock:!0}))},loadDone:function(){this.setData({recordLoadDone:!0})},listenAudio:function(){if(this.data.isRecording)return wx.showToast({icon:"none",title:"音频录制中，稍后再试"}),!1;this.data.audioLock?wx.showToast({icon:"none",title:"音频播放中"}):(this.creatAnimationTalk(!0),i.src=this.data.recordUrl,i.play(),this.setData({audioLock:!0}))},innerAudioContextListener:function(){var t=this;i.onStop((function(){t.creatAnimationTalk(!1),t.setData({audioLock:!1})})),i.onEnded((function(){t.creatAnimationTalk(!1),t.setData({audioLock:!1})})),i.onError((function(e){throw t.creatAnimationTalk(!1),t.setData({audioLock:!1}),new Error(e.errMsg)}))},recordAudio:function(){i.stop();r.start({duration:15e3,format:"mp3",sampleRate:16e3,encodeBitRate:64e3,numberOfChannels:1})},stopRecord:function(){r.stop()},recordEventListener:function(){var e=this;r.onStop((function(a){if(!e.data.recordEnded){wx.showLoading({title:"正在检测录音..."}),e.resetRecordStatus();var n=a.tempFilePath;o.default.getBase64(n).then((function(a){var n={data:a.data,taskId:e.data.taskId,textId:e.data.textId};e.setData({recordUrl:a.local}),o.default.checkAudio(n).then((function(a){var o=a.payload;e.customData.buttonLock=!1,e.setData({isRecording:!1}),wx.hideLoading(),e.dealRecordError(t({},o.response))}))})).catch((function(){wx.hideLoading(),wx.showToast({title:"录制没成功，请点击按钮重新试试哦",icon:"none",duration:2e3})}))}})),r.onError((function(t){if(!(t.errMsg.indexOf("fail auth deny")>-1))throw new Error(t);e.setData({isRecording:!1},(function(){e.creatCycleAnimation(!1),e.customData.buttonLock=!1})),clearInterval(e.customData.recordingTimer),o.default.authRecord()}))},dealRecordError:function(t){var e=t.error_code,a=t.record_status,o=t.error_positions,n=Number(a),r=Number(e);if(0!==n)switch(n){case-2:this.setErrorMsg(r);break;case-1:wx.showToast({title:"系统异常,稍后重试",icon:"none"})}else wx.showToast({title:"录制效果不错哦",icon:"none"}),this.entryNextAudio();this.setData({recordErrIndex:this.formmatErrorIndex(o),recordStatus:n,recordErrMsg:this.setErrorMsg(r,o),enableGoNext:this.setEnableGoNext(r,o)})},setEnableGoNext:function(t,e){if(e.length>0){var a=!1;switch(t){case 0:a=!0;break;case 4:a=!1;break;case 6:case 7:case 8:case 9:a=!0}return a}return!1},formmatErrorIndex:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=t.length;if(e>0){for(var a=[];e>0;){var o=t[e-1].word_length,n=t[e-1].start_index;for(a.push(n);o>0;)a.push(n+o),o-=1;e-=1}return a}return[]},setErrorMsg:function(t,e){var a="";if(e&&e.length>0)a="标注的字读错了，点击下一个或重录";else switch(t){case 0:wx.showToast({title:"录制效果不错哦!",icon:"none"}),a="";break;case 4:a="录制环境嘈杂，建议您在安静的环境下录制!";break;case 6:a="朗读过快，点击下一个或重录!";break;case 7:a="朗读过慢，点击下一个或重录！";break;case 8:a="朗读声音过大，点击下一个或重录！";break;case 9:a="朗读声音过小，点击下一个或重录！"}return a},resetRecordStatus:function(){this.setData({isRecording:!1})},nextRecord:function(){var t=this;this.data.enableGoNext?this.entryNextAudio():(this.setData({showToast:!0,toastType:"fail",toastTitle:"录制不合格,请重新录制!"}),setTimeout((function(){t.setData({showToast:!1})}),1e3))},onUnload:function(){i.stop(),this.stopRecord(),this.setData({recordEnded:!0})},onHide:function(){i.stop(),this.stopRecord(),this.setData({recordEnded:!0})},tmsAutoReport:!0,tmsReportEvents:[{name:"switchAutoRead",type:"bind:tap"},{name:"playInfoAudio",type:"bind:tap"},{name:"listenAudio",type:"bind:tap"},{name:"handleAudio",type:"bind:tap"},{name:"loadDone",type:"bind:load"},{name:"nextRecord",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/tts/pages/record/record.js'});require("modules/tts/pages/record/record.js");$gwx20_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_4 || [];
function gz$gwx20_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'pages-conta'])
Z([3,'container'])
Z([[7],[3,'isLoading']])
Z(z[3])
Z(z[3])
Z([[7],[3,'toastHeight']])
Z([[7],[3,'showToast']])
Z([[7],[3,'toastTitle']])
Z([[7],[3,'toastType']])
Z([[7],[3,'toastWidth']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_4=true;
var x=['./modules/tts/pages/recordtips/recordtips.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_4_1()
var aZ=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var t1=_n('view')
_rz(z,t1,'class',2,e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,3,e,s,gg)){e2.wxVkey=1
}
var b3=_v()
_(t1,b3)
if(_oz(z,4,e,s,gg)){b3.wxVkey=1
}
var o4=_v()
_(t1,o4)
if(_oz(z,5,e,s,gg)){o4.wxVkey=1
}
e2.wxXCkey=1
b3.wxXCkey=1
o4.wxXCkey=1
_(aZ,t1)
_(r,aZ)
var x5=_mz(z,'ui-toast',['height',6,'show',1,'title',2,'type',3,'width',4],[],e,s,gg)
_(r,x5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tts/pages/recordtips/recordtips.wxml'] = [$gwx20_XC_4, './modules/tts/pages/recordtips/recordtips.wxml'];else __wxAppCode__['modules/tts/pages/recordtips/recordtips.wxml'] = $gwx20_XC_4( './modules/tts/pages/recordtips/recordtips.wxml' );
	;__wxRoute = "modules/tts/pages/recordtips/recordtips";__wxRouteBegin = true;__wxAppCurrentFile__="modules/tts/pages/recordtips/recordtips.js";define("modules/tts/pages/recordtips/recordtips.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=n(require("../../../../@babel/runtime/regenerator")),e=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("../../logic/Controller"));function n(t){return t&&t.__esModule?t:{default:t}}Page({data:{taskId:"",isAgreed:!1,toneValue:"",toastType:"",toastTitle:"",toastWidth:"428rpx;",toastHeight:"252rpx;",showToast:!1,isLoading:!1},customData:{recorderManager:wx.getRecorderManager()},onLoad:function(t){this.setData({taskId:t.taskId})},onShow:function(){var t=getCurrentPages(),e=t[t.length-1].options;this.setData({toneValue:e.toneValue})},setImageLoad:function(){this.setData({isLoading:!0})},handleAgree:function(){this.setData({isAgreed:!this.data.isAgreed})},gotoTTSRules:function(){wx.navigateTo({url:"/modules/tts/pages/ttsrules/ttsrules"})},handleSubmit:function(){var n=this;return e(t.default.mark((function e(){var o,s,r,u,i,c,d;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,o=n,n.data.isAgreed){t.next=5;break}return wx.showToast({title:"请勾选下方规则",icon:"none"}),t.abrupt("return");case 5:return n.setData({showToast:!0,toastType:"loading",toastTitle:"正在检测你的环境噪音…"}),t.next=8,a.default.recordEnvAudio(n.customData.recorderManager,5e3).then((function(t){return t.tempFilePath}));case 8:return s=t.sent,t.next=11,a.default.getBase64(s).then((function(t){return t}));case 11:return r=t.sent,u=r.data,t.next=15,a.default.checkEnvAudio(n.data.taskId,u).then((function(t){return t}));case 15:i=t.sent,c=i.payload,d=c.response.check_status,n.setData({showToast:!1}),0===Number(d)?(n.setData({showToast:!0,toastType:"success",toastTitle:"噪声检测合格，即将进入定制"}),setTimeout((function(){n.setData({showToast:!1}),n.gotoNextStep(n.data.taskId)}),1e3)):wx.showModal({title:"",content:"检测到环境嘈杂，为保证录制效果，建议您在安静的环境下录制",showCancel:!0,cancelText:"稍后定制",cancelColor:"#333333",confirmText:"重新检测",confirmColor:"#4A89FF",success:function(t){if(t.confirm)return o.handleSubmit()}}),t.next=26;break;case 22:t.prev=22,t.t0=t.catch(0),n.setData({showToast:!1}),t.t0.errMsg.indexOf("fail auth deny")>-1&&a.default.authRecord().then((function(){})).catch((function(){}));case 26:case"end":return t.stop()}}),e,null,[[0,22]])})))()},gotoNextStep:function(t){wx.navigateTo({url:"/modules/tts/pages/record/record?taskId=".concat(t,"&toneValue=").concat(this.data.toneValue)})},tmsAutoReport:!0,tmsReportEvents:[{name:"setImageLoad",type:"bind:load"},{name:"handleAgree",type:"bind:tap"},{name:"gotoTTSRules",type:"catch:tap"},{name:"handleSubmit",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/tts/pages/recordtips/recordtips.js'});require("modules/tts/pages/recordtips/recordtips.js");$gwx20_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_5 || [];
function gz$gwx20_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'pages-container selecttone'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'toneList']])
Z([3,'id'])
Z([3,'chooseItem'])
Z([3,'selecttone-list__item'])
Z([[6],[[7],[3,'item']],[3,'value']])
Z([[2,'==='],[[7],[3,'currTone']],[[6],[[7],[3,'item']],[3,'value']]])
Z([[7],[3,'showItemRadio']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_5=true;
var x=['./modules/tts/pages/selecttone/selecttone.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_5_1()
var f7=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var c8=_v()
_(f7,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_mz(z,'view',['bindtap',6,'class',1,'data-value',2],[],cAB,o0,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,9,cAB,o0,gg)){tEB.wxVkey=1
}
else{tEB.wxVkey=2
var eFB=_v()
_(tEB,eFB)
if(_oz(z,10,cAB,o0,gg)){eFB.wxVkey=1
}
eFB.wxXCkey=1
}
tEB.wxXCkey=1
_(oBB,aDB)
return oBB
}
c8.wxXCkey=2
_2z(z,4,h9,e,s,gg,c8,'item','index','id')
_(r,f7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tts/pages/selecttone/selecttone.wxml'] = [$gwx20_XC_5, './modules/tts/pages/selecttone/selecttone.wxml'];else __wxAppCode__['modules/tts/pages/selecttone/selecttone.wxml'] = $gwx20_XC_5( './modules/tts/pages/selecttone/selecttone.wxml' );
	;__wxRoute = "modules/tts/pages/selecttone/selecttone";__wxRouteBegin = true;__wxAppCurrentFile__="modules/tts/pages/selecttone/selecttone.js";define("modules/tts/pages/selecttone/selecttone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("../../logic/Controller"));function n(e){return e&&e.__esModule?e:{default:e}}var r={boy:1,man:3,girl:0,woman:2};Page({data:{toneList:[{id:0,value:"woman",label:"女声",bgName:"bg-vwomen.png",bgActive:"bg-vwomen_active.png"},{id:1,value:"man",label:"男声",bgName:"bg-vmen.png",bgActive:"bg-vmen_active.png"},{id:2,value:"boy",label:"童声男",bgName:"bg-vboy.png",bgActive:"bg-vboy_active.png"},{id:3,value:"girl",label:"童声女",bgName:"bg-vgirl.png",bgActive:"bg-vgirl_active.png"}],wecarId:"",currTone:"",showItemRadio:!1},onLoad:function(e){this.setData({wecarId:e.wecarId})},chooseItem:function(e){this.setData({currTone:e.currentTarget.dataset.value})},setItemRadio:function(){this.setData({showItemRadio:!0})},gotoNextPage:function(){var n=this;return t(e.default.mark((function t(){var o,c,i,s,g,u,d;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,n.data.currTone){e.next=5;break}wx.showToast({title:"请选择音色",icon:"none"}),e.next=12;break;case 5:return e.next=7,a.default.createTask(+r[n.data.currTone],n.data.wecarId,"https://xxxxx.xxxx.xxx").then((function(e){return e}));case 7:o=e.sent,c=o.resData,i=c.payload,s=i.response,g=s.taskid,u=s.create_status,d=s.msg,0==+u?(wx.getStorageSync("ttsRecording")&&wx.removeStorageSync("ttsRecording"),wx.navigateTo({url:"/modules/tts/pages/recordtips/recordtips?taskId=".concat(g,"&toneValue=").concat(n.data.currTone)})):wx.showToast({title:d||"创建失败，请稍后重试!",icon:"none"});case 12:e.next=17;break;case 14:throw e.prev=14,e.t0=e.catch(0),new Error(e.t0);case 17:case"end":return e.stop()}}),t,null,[[0,14]])})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"chooseItem",type:"bind:tap"},{name:"setItemRadio",type:"bind:load"},{name:"gotoNextPage",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/tts/pages/selecttone/selecttone.js'});require("modules/tts/pages/selecttone/selecttone.js");$gwx20_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_6 || [];
function gz$gwx20_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'catchTouchMove'])
Z([3,'modal'])
Z([3,'删除语音包'])
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_6=true;
var x=['./modules/tts/pages/ttslist/ttslist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_6_1()
var oHB=_mz(z,'modal',['catchtouchmove',0,'id',1,'title',1],[],e,s,gg)
_(r,oHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tts/pages/ttslist/ttslist.wxml'] = [$gwx20_XC_6, './modules/tts/pages/ttslist/ttslist.wxml'];else __wxAppCode__['modules/tts/pages/ttslist/ttslist.wxml'] = $gwx20_XC_6( './modules/tts/pages/ttslist/ttslist.wxml' );
	;__wxRoute = "modules/tts/pages/ttslist/ttslist";__wxRouteBegin = true;__wxAppCurrentFile__="modules/tts/pages/ttslist/ttslist.js";define("modules/tts/pages/ttslist/ttslist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=i(require("../../../../@babel/runtime/regenerator")),e=require("../../../../@babel/runtime/helpers/asyncToGenerator");require("../../../../@babel/runtime/helpers/Arrayincludes");var a=i(require("../../logic/Controller"));function i(t){return t&&t.__esModule?t:{default:t}}var s="/modules/tts/pages/fillform/fillform",o="/modules/tts/pages/selecttone/selecttone";Page({data:{voiceLists:[],isShow:!1,maskShow:!0,id:"",isplay:!1,audioSrc:"",timbre:"",name:"",editId:"",btnLock:!0,timer:null,wecarId:""},onLoad:function(t){var e=this;this.setData({wecarId:t.wecarId}),this.modal=this.selectComponent("#modal"),this.audioCtx=wx.createInnerAudioContext(),this.audioCtx.obeyMuteSwitch=!1,this.audioCtx.onPlay((function(){e.data.isplay||e.audioCtx.stop()})),this.audioCtx.onEnded((function(){e.setData({isplay:!1})}))},onShow:function(){this.setData({btnLock:!0}),this.getLists()},getLists:function(){var t=this;wx.showLoading(),a.default.getLists().then((function(e){if(wx.hideLoading(),0!==e.errCode)wx.showToast({title:"加载失败",icon:"none"});else{if(0===e.resData.data.length)return void t.setData({voiceLists:[],isShow:!0});var a=[],i=[];e.resData.data.forEach((function(t){t.audioInfo.forEach((function(t){i.includes(t.taskid)||(a.push(t),i.push(t.taskid))}))})),0!==a.filter((function(t){return"-1"!==t.progress&&100!==t.progress})).length?t.startPolling():t.clearTimer(),t.setData({voiceLists:a}),0===a.length&&t.setData({isShow:!0})}})).catch((function(){wx.hideLoading(),wx.showToast({title:"请求失败",icon:"none"})}))},startPolling:function(){var t=this;this.data.timer=setInterval((function(){t.getAudioProgress()}),3e4)},clearTimer:function(){clearInterval(this.data.timer),this.setData({timer:null})},getAudioProgress:function(){var t=this;a.default.getLists().then((function(e){if(0===e.errCode){var a=[],i=[];e.resData.data.forEach((function(t){t.audioInfo.forEach((function(t){i.includes(t.taskid)||(a.push(t),i.push(t.taskid))}))})),0===a.filter((function(t){return"-1"!==t.progress&&100!==t.progress})).length&&t.clearTimer(),t.setData({voiceLists:a}),0===a.length&&t.setData({isShow:!0})}else t.clearTimer()})).catch((function(){t.clearTimer()}))},onReady:function(){},audioPlay:function(t){var e=t.currentTarget.dataset,a=e.id,i=e.src;this.setData({id:a}),this.data.isplay||this.audioCtx.pause(),this.playAudio(i)},audioPause:function(t){var e=t.currentTarget.dataset,a=e.id,i=e.src;this.setData({id:a,isplay:!1}),i===this.data.audioSrc?(this.audioCtx.pause(),this.setData({audioSrc:i})):(this.data.isplay||this.audioCtx.stop(),this.playAudio(i))},playAudio:function(t){this.audioCtx.src=t,this.audioCtx.play(),this.setData({audioSrc:t,isplay:!0})},clickEdit:function(t){var e=t.currentTarget.dataset,a=e.timbre,i=e.name,s=e.id;this.setData({maskShow:!1,timbre:a,name:i,editId:s})},handleEditMask:function(){this.setData({maskShow:!0})},clickDel:function(t){var e=this,a=t.currentTarget.dataset;this.modal=this.selectComponent("#modal"),this.modal.show({title:"",content:"",cancelText:"删除",cancelColor:"#333333",confirmText:"取消",confirmColor:"#4a89ff",success:function(t){t.confirm||e.deletetAudio(a.del_id),e.setData({maskShow:!0})}})},clickEditCustomName:function(t){if(this.data.btnLock){var e=this,a=t.currentTarget.dataset;wx.navigateTo({url:"".concat(s,"?type=edit&taskId=").concat(a.edit_id,"&name=").concat(a.edit_name)}),setTimeout((function(){e.setData({maskShow:!0})}),1500),this.setData({btnLock:!1})}},customVoicePackage:function(){this.data.voiceLists.length>=10?wx.showToast({title:"录制的语音包过多，\n请删除之前不用的语音包",icon:"none"}):this.data.btnLock&&(this.setData({btnLock:!1}),wx.navigateTo({url:"".concat(o,"?wecarId=").concat(this.data.wecarId)}))},catchTouchMove:function(){return!0},onUnload:function(){this.clearTimer(),this.audioCtx.stop(),this.audioCtx.offPlay(),this.audioCtx.offEnded(),this.setData({isplay:!1})},onHide:function(){this.clearTimer(),this.audioCtx.stop(),this.setData({isplay:!1})},deletetAudio:function(i){var s=this;return e(t.default.mark((function e(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,wx.showLoading({title:"删除中..."});case 2:return t.next=4,a.default.deleteAudio(i).then((function(t){if(wx.hideLoading(),0!==t.errCode)wx.showToast({title:"删除失败",icon:"none"});else{var e=t.resData.res.stats;e&&e.removed||e&&e.updated?(wx.showToast({title:"删除成功",mask:!1}),s.getLists()):wx.showToast({title:"删除失败",icon:"none"})}})).catch((function(){wx.hideLoading(),wx.showToast({title:"系统异常",icon:"none"})}));case 4:case"end":return t.stop()}}),e)})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"audioPlay",type:"bind:tap"},{name:"audioPause",type:"bind:tap"},{name:"clickEdit",type:"bind:tap"},{name:"customVoicePackage",type:"bind:tap"},{name:"handleEditMask",type:"catch:tap"},{name:"clickDel",type:"bind:tap"},{name:"clickEditCustomName",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/tts/pages/ttslist/ttslist.js'});require("modules/tts/pages/ttslist/ttslist.js");$gwx20_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_7 || [];
function gz$gwx20_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_7=true;
var x=['./modules/tts/pages/ttsrules/ttsrules.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tts/pages/ttsrules/ttsrules.wxml'] = [$gwx20_XC_7, './modules/tts/pages/ttsrules/ttsrules.wxml'];else __wxAppCode__['modules/tts/pages/ttsrules/ttsrules.wxml'] = $gwx20_XC_7( './modules/tts/pages/ttsrules/ttsrules.wxml' );
	;__wxRoute = "modules/tts/pages/ttsrules/ttsrules";__wxRouteBegin = true;__wxAppCurrentFile__="modules/tts/pages/ttsrules/ttsrules.js";define("modules/tts/pages/ttsrules/ttsrules.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{isAgreed:!1},handleAgree:function(){this.setData({isAgreed:!this.data.isAgreed})},handleSubmit:function(){wx.navigateTo({url:"/pages/..."})},tmsAutoReport:!0,tmsReportEvents:[]});
},{isPage:true,isComponent:true,currentFile:'modules/tts/pages/ttsrules/ttsrules.js'});require("modules/tts/pages/ttsrules/ttsrules.js");