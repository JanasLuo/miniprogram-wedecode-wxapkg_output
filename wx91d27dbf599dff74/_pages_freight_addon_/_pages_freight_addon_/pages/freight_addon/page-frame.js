var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/freight_addon/index',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","navigationBarTitleText":"运费凑单","usingComponents":{"recommend":"/pages/taro/components/jd-recommend/index"},"componentPlaceholder":{"recommend":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addTemplateDependencies("pages/freight_addon/index",["common/toast/toast","pages/components/message-box/index"]);var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45 || [];
__WXML_GLOBAL__.ops_set.$gwx45=z;
__WXML_GLOBAL__.ops_init.$gwx45=true;
var nv_require=function(){var nnm={"p_./pages/freight_addon/tools.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/freight_addon/index.wxml']={};
f_['./pages/freight_addon/index.wxml']['tools'] =f_['./pages/freight_addon/tools.wxs'] || nv_require("p_./pages/freight_addon/tools.wxs");
f_['./pages/freight_addon/index.wxml']['tools']();

f_['./pages/freight_addon/tools.wxs'] = nv_require("p_./pages/freight_addon/tools.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_getFreightDesc(nv_category,nv_freight){var nv_key = nv_category == 0 ? 'nofresh':'fresh';var nv_freightObj = nv_freight[((nt_0=(nv_key),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];if (nv_freightObj){if (nv_freightObj.nv_overweight)return('已超重，需支付续重运费'); else if (nv_freightObj.nv_amount <= 0)return('已免运费'); else if (nv_freightObj.nv_amount > 0)return('差' + nv_freightObj.nv_amount + '元，免运费');};return('')};function nv_formatNumber(nv_val,nv_len){nv_len = nv_len || 2;var nv_value = +nv_val;var nv_num = nv_value.nv_toFixed(nv_len);if (nv_num == 0){nv_num = nv_value.nv_toPrecision(1)};return(nv_num)};nv_module.nv_exports = ({nv_getFreightDesc:nv_getFreightDesc,nv_formatNumber:nv_formatNumber,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx45();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead(["[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item\x22]{display:block}\n[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view\x22]{display:block;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/freight_addon/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/freight_addon/');$gwx45_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_0 || [];
function gz$gwx45_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper'])
Z([3,'tabs fixed'])
Z([[7],[3,'showCategory']])
Z([3,'tabs_wrap'])
Z([3,'switchCategory'])
Z([a,[3,'tab '],[[2,'?:'],[[2,'=='],[[7],[3,'category']],[1,0]],[1,'cur'],[1,'']]])
Z([3,'0'])
Z([3,''])
Z([[2,'=='],[[7],[3,'category']],[1,0]])
Z(z[7])
Z([3,'info'])
Z([3,'name'])
Z([3,'非生鲜商品'])
Z([3,'desc'])
Z([a,[3,' '],[[12],[[6],[[7],[3,'tools']],[3,'getFreightDesc']],[[5],[[5],[1,0]],[[7],[3,'freight']]]]])
Z(z[4])
Z([a,z[5][1],[[2,'?:'],[[2,'=='],[[7],[3,'category']],[1,1]],[1,'cur'],[1,'']]])
Z([3,'1'])
Z(z[7])
Z([[2,'=='],[[7],[3,'category']],[1,1]])
Z(z[7])
Z(z[10])
Z(z[11])
Z([3,'生鲜商品'])
Z(z[13])
Z([a,z[14][1],[[12],[[6],[[7],[3,'tools']],[3,'getFreightDesc']],[[5],[[5],[1,1]],[[7],[3,'freight']]]]])
Z([3,'nav_price'])
Z([[7],[3,'navsScrollInto']])
Z([3,'true'])
Z(z[28])
Z([3,'nav_price_inner'])
Z([[7],[3,'navs']])
Z([3,'title'])
Z([3,'switchNavPrice'])
Z([a,[3,'item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'selected']],[1,'cur'],[1,'']]])
Z([[7],[3,'category']])
Z([[7],[3,'index']])
Z([[2,'+'],[[6],[[7],[3,'item']],[3,'min']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'selected']])
Z([a,[3,'nav_'],z[36]])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'list xlist'])
Z([a,[3,'padding-top: '],[[2,'?:'],[[7],[3,'showCategory']],[1,'186rpx'],[1,'96rpx']]])
Z([[2,'&&'],[[7],[3,'plusBanner']],[[6],[[7],[3,'plusBanner']],[3,'show']]])
Z([3,'onPlusBannerTap'])
Z([3,'banner_plus'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'navs']],[3,'length']]],[[2,'!'],[[6],[[7],[3,'plusBanner']],[3,'imgUrl']]]])
Z([3,'img'])
Z([[6],[[7],[3,'plusBanner']],[3,'imgUrl']])
Z([[6],[[7],[3,'list']],[3,'length']])
Z([3,'xlist_group'])
Z([[7],[3,'list']])
Z([3,'sku'])
Z([3,'doAction'])
Z([3,'xlist_item good'])
Z([3,'gotoItemPage'])
Z(z[35])
Z([[6],[[7],[3,'item']],[3,'clk']])
Z([[6],[[7],[3,'item']],[3,'img']])
Z([[6],[[7],[3,'item']],[3,'t']])
Z([[6],[[7],[3,'item']],[3,'jp']])
Z([[6],[[7],[3,'item']],[3,'sku']])
Z([[6],[[7],[3,'item']],[3,'wt']])
Z(z[48])
Z([3,'aspectFit'])
Z(z[59])
Z(z[11])
Z([a,[[6],[[7],[3,'item']],[3,'t']]])
Z([3,'price'])
Z([a,[3,'￥'],[[6],[[7],[3,'item']],[3,'jp']]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'wt']],[1,0]])
Z([3,'weight'])
Z([a,[3,'重量：'],[[12],[[6],[[7],[3,'tools']],[3,'formatNumber']],[[5],[[6],[[7],[3,'item']],[3,'wt']]]],[3,'kg']])
Z([3,'bubble'])
Z([3,'add'])
Z([3,'add2Cart'])
Z([[7],[3,'emptyData']])
Z([3,'empty'])
Z([3,'icon_search'])
Z([3,'tips'])
Z([3,'暂无可凑单商品，请稍后再试'])
Z(z[78])
Z(z[79])
Z(z[80])
Z([3,'该价格区间无凑单商品'])
Z([3,'看下其他价格区间的商品吧~'])
Z([3,'bottom_bar'])
Z([3,'bottom_bar_wrap'])
Z([3,'subtotal'])
Z([a,[[2,'?:'],[[2,'=='],[[7],[3,'category']],[1,0]],[1,'非'],[1,'']],[3,'生鲜商品小计：']])
Z(z[69])
Z([a,z[70][1],[[6],[[6],[[7],[3,'freight']],[[2,'?:'],[[2,'=='],[[7],[3,'category']],[1,0]],[1,'nofresh'],[1,'fresh']]],[3,'total']]])
Z(z[72])
Z([a,[3,'('],[[6],[[6],[[7],[3,'freight']],[[2,'?:'],[[2,'=='],[[7],[3,'category']],[1,0]],[1,'nofresh'],[1,'fresh']]],[3,'weight']],[3,' kg)']])
Z([[2,'>'],[[6],[[6],[[7],[3,'freight']],[[2,'?:'],[[2,'=='],[[7],[3,'category']],[1,0]],[1,'nofresh'],[1,'fresh']]],[3,'amount']],[1,0]])
Z([3,'tip'])
Z([3,'差'])
Z(z[69])
Z([a,z[70][1],[[6],[[6],[[7],[3,'freight']],[[2,'?:'],[[2,'=='],[[7],[3,'category']],[1,0]],[1,'nofresh'],[1,'fresh']]],[3,'amount']]])
Z([a,z[94][1],[[6],[[6],[[7],[3,'freight']],[[2,'?:'],[[2,'=='],[[7],[3,'category']],[1,0]],[1,'nofresh'],[1,'fresh']]],[3,'freeWeight']],[3,' kg 以内)免运费']])
Z([3,'showFreightTips'])
Z([3,'icon_info'])
Z([[2,'<='],[[6],[[6],[[7],[3,'freight']],[[2,'?:'],[[2,'=='],[[7],[3,'category']],[1,0]],[1,'nofresh'],[1,'fresh']]],[3,'amount']],[1,0]])
Z(z[96])
Z([3,'已免运费'])
Z(z[101])
Z(z[102])
Z([3,'back'])
Z(z[108])
Z([a,[[7],[3,'backText']]])
Z([[7],[3,'loadRec']])
Z([[7],[3,'recProps']])
Z([[7],[3,'loading']])
Z([3,'xloading full_page'])
Z([[8],'msgbox',[[7],[3,'msgbox']]])
Z([3,'tplMessageBox'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_0=true;
var x=['./pages/freight_addon/index.wxml','../../pages/components/message-box/index.wxml','../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_0_1()
var oB=e_[x[0]].i
var fE=_n('view')
_rz(z,fE,'class',0,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',1,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,2,e,s,gg)){oH.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',3,e,s,gg)
var oJ=_mz(z,'view',['bind:tap',4,'class',1,'data-category',2,'data-price',3,'data-selected',4,'data-weight',5],[],e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',10,e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',11,e,s,gg)
var tM=_oz(z,12,e,s,gg)
_(aL,tM)
_(lK,aL)
var eN=_n('view')
_rz(z,eN,'class',13,e,s,gg)
var bO=_oz(z,14,e,s,gg)
_(eN,bO)
_(lK,eN)
_(oJ,lK)
_(cI,oJ)
var oP=_mz(z,'view',['bind:tap',15,'class',1,'data-category',2,'data-price',3,'data-selected',4,'data-weight',5],[],e,s,gg)
var xQ=_n('view')
_rz(z,xQ,'class',21,e,s,gg)
var oR=_n('view')
_rz(z,oR,'class',22,e,s,gg)
var fS=_oz(z,23,e,s,gg)
_(oR,fS)
_(xQ,oR)
var cT=_n('view')
_rz(z,cT,'class',24,e,s,gg)
var hU=_oz(z,25,e,s,gg)
_(cT,hU)
_(xQ,cT)
_(oP,xQ)
_(cI,oP)
_(oH,cI)
}
var oV=_mz(z,'scroll-view',['class',26,'scrollIntoView',1,'scrollWithAnimation',2,'scrollX',3],[],e,s,gg)
var cW=_n('view')
_rz(z,cW,'class',30,e,s,gg)
var oX=_v()
_(cW,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_mz(z,'view',['bind:tap',33,'class',1,'data-category',2,'data-index',3,'data-level',4,'data-selected',5,'id',6],[],t1,aZ,gg)
var x5=_oz(z,40,t1,aZ,gg)
_(o4,x5)
_(e2,o4)
return e2
}
oX.wxXCkey=2
_2z(z,31,lY,e,s,gg,oX,'item','index','title')
_(oV,cW)
_(hG,oV)
oH.wxXCkey=1
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,41,e,s,gg)){cF.wxVkey=1
var o6=_mz(z,'view',['class',42,'style',1],[],e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,44,e,s,gg)){f7.wxVkey=1
var h9=_mz(z,'view',['bind:tap',45,'class',1,'hidden',2],[],e,s,gg)
var o0=_mz(z,'image',['class',48,'src',1],[],e,s,gg)
_(h9,o0)
_(f7,h9)
}
var c8=_v()
_(o6,c8)
if(_oz(z,50,e,s,gg)){c8.wxVkey=1
var cAB=_n('view')
_rz(z,cAB,'class',51,e,s,gg)
var oBB=_v()
_(cAB,oBB)
var lCB=function(tEB,aDB,eFB,gg){
var oHB=_mz(z,'view',['bind:tap',54,'class',1,'data-action',2,'data-category',3,'data-clk',4,'data-cover',5,'data-name',6,'data-price',7,'data-sku',8,'data-weight',9],[],tEB,aDB,gg)
var xIB=_mz(z,'image',['class',64,'mode',1,'src',2],[],tEB,aDB,gg)
_(oHB,xIB)
var oJB=_n('view')
_rz(z,oJB,'class',67,tEB,aDB,gg)
var fKB=_oz(z,68,tEB,aDB,gg)
_(oJB,fKB)
_(oHB,oJB)
var cLB=_n('view')
_rz(z,cLB,'class',69,tEB,aDB,gg)
var oNB=_oz(z,70,tEB,aDB,gg)
_(cLB,oNB)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,71,tEB,aDB,gg)){hMB.wxVkey=1
var cOB=_n('view')
_rz(z,cOB,'class',72,tEB,aDB,gg)
var oPB=_oz(z,73,tEB,aDB,gg)
_(cOB,oPB)
_(hMB,cOB)
}
hMB.wxXCkey=1
_(oHB,cLB)
var lQB=_mz(z,'view',['bind:tap',74,'class',1,'data-action',2],[],tEB,aDB,gg)
_(oHB,lQB)
_(eFB,oHB)
return eFB
}
oBB.wxXCkey=2
_2z(z,52,lCB,e,s,gg,oBB,'item','index','sku')
_(c8,cAB)
}
else if(_oz(z,77,e,s,gg)){c8.wxVkey=2
var aRB=_n('view')
_rz(z,aRB,'class',78,e,s,gg)
var tSB=_n('view')
_rz(z,tSB,'class',79,e,s,gg)
_(aRB,tSB)
var eTB=_n('view')
_rz(z,eTB,'class',80,e,s,gg)
var bUB=_n('text')
var oVB=_oz(z,81,e,s,gg)
_(bUB,oVB)
_(eTB,bUB)
_(aRB,eTB)
_(c8,aRB)
}
else{c8.wxVkey=3
var xWB=_n('view')
_rz(z,xWB,'class',82,e,s,gg)
var oXB=_n('view')
_rz(z,oXB,'class',83,e,s,gg)
_(xWB,oXB)
var fYB=_n('view')
_rz(z,fYB,'class',84,e,s,gg)
var cZB=_n('text')
var h1B=_oz(z,85,e,s,gg)
_(cZB,h1B)
_(fYB,cZB)
var o2B=_n('text')
var c3B=_oz(z,86,e,s,gg)
_(o2B,c3B)
_(fYB,o2B)
_(xWB,fYB)
_(c8,xWB)
}
f7.wxXCkey=1
c8.wxXCkey=1
_(cF,o6)
}
var o4B=_n('view')
_rz(z,o4B,'class',87,e,s,gg)
var l5B=_n('view')
_rz(z,l5B,'class',88,e,s,gg)
var t7B=_n('view')
_rz(z,t7B,'class',89,e,s,gg)
var e8B=_oz(z,90,e,s,gg)
_(t7B,e8B)
var b9B=_n('text')
_rz(z,b9B,'class',91,e,s,gg)
var o0B=_oz(z,92,e,s,gg)
_(b9B,o0B)
_(t7B,b9B)
var xAC=_n('text')
_rz(z,xAC,'class',93,e,s,gg)
var oBC=_oz(z,94,e,s,gg)
_(xAC,oBC)
_(t7B,xAC)
_(l5B,t7B)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,95,e,s,gg)){a6B.wxVkey=1
var fCC=_n('view')
_rz(z,fCC,'class',96,e,s,gg)
var cDC=_oz(z,97,e,s,gg)
_(fCC,cDC)
var hEC=_n('text')
_rz(z,hEC,'class',98,e,s,gg)
var oFC=_oz(z,99,e,s,gg)
_(hEC,oFC)
_(fCC,hEC)
var cGC=_oz(z,100,e,s,gg)
_(fCC,cGC)
var oHC=_mz(z,'view',['bind:tap',101,'class',1],[],e,s,gg)
_(fCC,oHC)
_(a6B,fCC)
}
else if(_oz(z,103,e,s,gg)){a6B.wxVkey=2
var lIC=_n('view')
_rz(z,lIC,'class',104,e,s,gg)
var aJC=_oz(z,105,e,s,gg)
_(lIC,aJC)
var tKC=_mz(z,'view',['bind:tap',106,'class',1],[],e,s,gg)
_(lIC,tKC)
_(a6B,lIC)
}
a6B.wxXCkey=1
_(o4B,l5B)
var eLC=_mz(z,'view',['bind:tap',108,'class',1],[],e,s,gg)
var bMC=_oz(z,110,e,s,gg)
_(eLC,bMC)
_(o4B,eLC)
_(fE,o4B)
cF.wxXCkey=1
_(r,fE)
var xC=_v()
_(r,xC)
if(_oz(z,111,e,s,gg)){xC.wxVkey=1
var oNC=_n('recommend')
_rz(z,oNC,'extraProps',112,e,s,gg)
_(xC,oNC)
}
var oD=_v()
_(r,oD)
if(_oz(z,113,e,s,gg)){oD.wxVkey=1
var xOC=_n('view')
_rz(z,xOC,'class',114,e,s,gg)
_(oD,xOC)
}
_ai(oB,x[1],e_,x[0],80,2)
var oPC=_v()
_(r,oPC)
var fQC=_oz(z,116,e,s,gg)
var cRC=_gd(x[0],fQC,e_,d_)
if(cRC){
var hSC=_1z(z,115,e,s,gg) || {}
var cur_globalf=gg.f
oPC.wxXCkey=3
cRC(hSC,hSC,oPC,gg)
gg.f=cur_globalf
}
else _w(fQC,x[0],81,14)
_ai(oB,x[2],e_,x[0],82,2)
var oTC=_v()
_(r,oTC)
var cUC=_oz(z,118,e,s,gg)
var oVC=_gd(x[0],cUC,e_,d_)
if(oVC){
var lWC=_1z(z,117,e,s,gg) || {}
var cur_globalf=gg.f
oTC.wxXCkey=3
oVC(lWC,lWC,oTC,gg)
gg.f=cur_globalf
}
else _w(cUC,x[0],83,14)
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
oB.pop()
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/freight_addon/index.wxml'] = [$gwx45_XC_0, './pages/freight_addon/index.wxml'];else __wxAppCode__['pages/freight_addon/index.wxml'] = $gwx45_XC_0( './pages/freight_addon/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/freight_addon/index.wxss'] = setCssToHead([".",[1],"mod_msgbox_mask{position:fixed;z-index:2000;top:0;left:0;height:100vh;width:100vw;background:rgba(0,0,0,.6)}\n.",[1],"mod_msgbox_wrap{position:fixed;z-index:5000;width:80%;max-width:",[0,540],";top:50%;left:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);box-sizing:border-box;padding:",[0,30],";text-align:center;border-radius:",[0,12],";color:#333;background-color:#fff;overflow:hidden;box-shadow:0 ",[0,1]," ",[0,10]," 0 rgba(0,0,0,.3)}\n.",[1],"mod_msgbox_wrap .",[1],"close{padding:",[0,24],";position:absolute;top:0;right:0;z-index:2}\n.",[1],"mod_msgbox_wrap .",[1],"close:after{content:\x22\x22;display:block;width:",[0,40],";height:",[0,40],";background:url(https://img11.360buyimg.com/jdphoto/s26x26_jfs/t20200/269/1212369053/195/6b0e6c19/5b226bbbNc1bf4568.png) 50% no-repeat;background-size:",[0,22]," auto}\n.",[1],"mod_msgbox_wrap .",[1],"icon{display:block;width:",[0,100],";height:",[0,100],";margin:",[0,10]," auto 0;background:url(https://img11.360buyimg.com/jdphoto/s100x100_jfs/t20086/346/1650575657/907/18d124ec/5b22765dNc3c198e0.png) no-repeat;background-size:",[0,100]," auto}\n.",[1],"mod_msgbox_wrap .",[1],"icon.",[1],"icon_success{background:url(https://img11.360buyimg.com/jdphoto/s100x100_jfs/t21700/176/1198795190/1016/d39b4201/5b227680N605dcce7.png) no-repeat;background-size:",[0,100]," auto}\n.",[1],"mod_msgbox_wrap .",[1],"title{font-size:",[0,32],"}\n.",[1],"mod_msgbox_wrap .",[1],"small{font-size:",[0,24],";color:#999;display:inline-block;max-height:",[0,400],";overflow:auto}\n.",[1],"mod_msgbox_wrap .",[1],"title+.",[1],"small{margin-top:",[0,16],"}\n.",[1],"mod_msgbox_wrap .",[1],"btns{position:relative;display:-webkit-flex;display:flex}\n.",[1],"mod_msgbox_wrap .",[1],"btns:last-child{margin:",[0,20]," ",[0,-30]," ",[0,-30],"}\n.",[1],"mod_msgbox_wrap .",[1],"btns .",[1],"btn{-webkit-flex:1;flex:1;text-align:center;position:relative;width:",[0,200],";height:",[0,88],";line-height:",[0,88],";background:#fff;color:#333;font-size:",[0,28],"}\n.",[1],"mod_msgbox_wrap .",[1],"btns .",[1],"btn:before{content:\x22\x22;position:absolute;z-index:1;height:0;border-top:",[0,1]," solid #e5e5e5;left:0;right:0;top:0}\n.",[1],"mod_msgbox_wrap .",[1],"btns .",[1],"btn.",[1],"btn_red{color:#e93b3d}\n.",[1],"mod_msgbox_wrap .",[1],"btns .",[1],"btn+.",[1],"btn:after{content:\x22\x22;position:absolute;z-index:1;width:0;border-left:",[0,1]," solid #e5e5e5;top:0;bottom:0;left:0}\n.",[1],"mod_msgbox_wrap.",[1],"info{padding:0 ",[0,30]," ",[0,30],"}\n.",[1],"mod_msgbox_wrap.",[1],"info .",[1],"small{text-align:left}\n.",[1],"mod_msgbox_wrap.",[1],"info .",[1],"title{position:relative;padding:0 ",[0,60],";height:",[0,92],";line-height:",[0,92],"}\n.",[1],"mod_msgbox_wrap.",[1],"info .",[1],"title:after{content:\x22\x22;position:absolute;z-index:1;height:0;left:0;right:0;bottom:0;margin:0 ",[0,-30],";border-bottom:",[0,1]," solid #e5e5e5}\n.",[1],"mod_msgbox_wrap.",[1],"freight .",[1],"title{padding-bottom:",[0,20],"}\n.",[1],"mod_msgbox_wrap.",[1],"freight .",[1],"title:after{content:\x22\x22;position:absolute;height:0;top:",[0,92],";left:0;right:0;bottom:0;border-bottom:",[0,1]," solid #e5e5e5}\n.",[1],"mod_msgbox_wrap.",[1],"freight .",[1],"content{font-size:",[0,26],";display:-webkit-flex;display:flex;max-height:",[0,400],";overflow:auto;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:baseline;align-items:baseline}\n.",[1],"mod_msgbox_wrap.",[1],"freight .",[1],"content .",[1],"row{padding:",[0,10]," 0;text-align:left}\n.",[1],"mod_msgbox_wrap.",[1],"freight .",[1],"content .",[1],"row .",[1],"rule{display:inline;color:#e93b3d}\n.",[1],"mod_msgbox_wrap.",[1],"freight .",[1],"content .",[1],"row.",[1],"list{padding-top:0}\n.",[1],"mod_msgbox_wrap.",[1],"freight .",[1],"content .",[1],"row.",[1],"area{padding-bottom:0}\n.",[1],"mod_msgbox_wrap.",[1],"freight .",[1],"content .",[1],"list_item{display:-webkit-flex;display:flex}\n.",[1],"mod_msgbox_wrap.",[1],"freight .",[1],"content .",[1],"list_item .",[1],"threshold{-webkit-flex:1;flex:1}\n.",[1],"mod_msgbox_wrap.",[1],"freight .",[1],"content .",[1],"list_item .",[1],"freeshipping{color:#e93b3d;padding-left:",[0,180],"}\n.",[1],"xloading{overflow:hidden;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"xloading.",[1],"full_page{position:fixed;top:0;right:0;bottom:0;left:0;z-index:301}\n.",[1],"xloading:after{content:\x22\x22;display:inline-block;margin-top:15px;height:15px;width:30px;border:2px solid #e93b3d;border-top:0;border-radius:0 0 15px 15px;-webkit-transform-origin:top center;transform-origin:top center;box-sizing:border-box;-webkit-animation:spin 1s linear infinite;animation:spin 1s linear infinite}\n@-webkit-keyframes spin{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes spin{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}.",[1],"wrapper,body{height:100%}\n.",[1],"wrapper{box-sizing:border-box;background:#f7f7f7}\n.",[1],"wrapper .",[1],"tabs_wrap{display:-webkit-flex;display:flex;background-color:#fff}\n.",[1],"wrapper .",[1],"tabs_wrap .",[1],"tab{-webkit-flex:1;flex:1;width:100%;text-align:center}\n.",[1],"wrapper .",[1],"tabs_wrap .",[1],"tab .",[1],"info{position:relative;display:inline-block;height:",[0,90],";line-height:1.3}\n.",[1],"wrapper .",[1],"tabs_wrap .",[1],"tab .",[1],"info .",[1],"name{padding-top:",[0,12],";font-size:",[0,28],"}\n.",[1],"wrapper .",[1],"tabs_wrap .",[1],"tab .",[1],"info .",[1],"desc{font-size:",[0,20],";color:#999}\n.",[1],"wrapper .",[1],"tabs_wrap .",[1],"tab.",[1],"cur .",[1],"info .",[1],"desc,.",[1],"wrapper .",[1],"tabs_wrap .",[1],"tab.",[1],"cur .",[1],"info .",[1],"name{color:#f2270c}\n.",[1],"wrapper .",[1],"tabs_wrap .",[1],"tab.",[1],"cur .",[1],"info:after{content:\x22\x22;position:absolute;bottom:0;left:50%;padding:0 ",[0,14],";width:100%;height:",[0,4],";background-color:#f2270c;-webkit-transform:translateX(-50%);transform:translateX(-50%);z-index:1;pointer-events:none}\n.",[1],"wrapper .",[1],"tabs .",[1],"nav_price{background-color:#f7f7f7}\n.",[1],"wrapper .",[1],"tabs .",[1],"nav_price_inner{padding:",[0,20]," 0;white-space:nowrap}\n.",[1],"wrapper .",[1],"tabs .",[1],"nav_price_inner .",[1],"item{display:inline-block;position:relative;font-size:",[0,28],";height:",[0,50],";line-height:",[0,50],";margin:0 ",[0,10],";padding:0 ",[0,22],";color:#666;background-color:#fff;border-radius:",[0,50],"}\n.",[1],"wrapper .",[1],"tabs .",[1],"nav_price_inner .",[1],"item.",[1],"cur{color:#fff;background-color:#f2270c}\n.",[1],"wrapper .",[1],"tabs.",[1],"fixed{min-height:",[0,90],";position:fixed;top:0;left:0;right:0;margin:0 auto;z-index:101}\n.",[1],"wrapper .",[1],"xlist_group{margin-top:0;border-radius:",[0,20],"}\n.",[1],"wrapper .",[1],"xlist_group .",[1],"good{position:relative;padding:",[0,30]," ",[0,20],";height:",[0,168],";margin-left:0}\n.",[1],"wrapper .",[1],"xlist_group .",[1],"good .",[1],"img{float:left;width:",[0,150],";height:",[0,150],";margin-right:",[0,20],"}\n.",[1],"wrapper .",[1],"xlist_group .",[1],"good .",[1],"name{font-weight:400;font-size:",[0,28],";color:#333;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}\n.",[1],"wrapper .",[1],"xlist_group .",[1],"good .",[1],"price{padding-top:",[0,14],";font-size:",[0,24],";color:#f2270c}\n.",[1],"wrapper .",[1],"xlist_group .",[1],"good .",[1],"price .",[1],"weight{color:#999;font-size:",[0,24],"}\n.",[1],"wrapper .",[1],"xlist_group .",[1],"good .",[1],"add:after{content:\x22\x22;display:block;width:",[0,60],";height:",[0,60],";background-color:#f2270c;background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeCAMAAAAM7l6QAAAATlBMVEUAAAD///////////////////////////////////////////////////////////////////////////////////////////////////+QlxstAAAAGXRSTlMA8QbtkQw51sKMPgjq3smVcDIX98aJU1RL4IJbmwAAAKBJREFUKM+NkksShCAMRAOKovgBRGf6/hcdN8gilYxv13lVKZoKHeOZSQbAkmTtPhtWRzLWI5LCjKLpAEMawB/NqYUFXQsLy931FAbUwoBQeNR0ADTtdP1Vl9sNp6jD7LFk7VvWRKI2JdYriPCWZNyK7XKyTwvA8Y/P03gwXegttjdmDyxVetzsLFU6DAMMS20w10FLjQk3E0vtMV3XW5Z+W0MWLzfQ0C8AAAAASUVORK5CYII\x3d);background-size:",[0,30],";background-repeat:no-repeat;background-position:",[0,14]," ",[0,14],";border-radius:",[0,6],";position:absolute;right:",[0,20],";bottom:",[0,20],"}\n.",[1],"wrapper .",[1],"xlist_group.",[1],"empty{background:#f7f7f7}\n.",[1],"wrapper .",[1],"empty{margin-top:",[0,100],"}\n.",[1],"wrapper .",[1],"empty .",[1],"icon_search{position:relative;margin:0 auto;width:",[0,180],";height:",[0,180],";border-radius:50%;background-color:#d6d6da}\n.",[1],"wrapper .",[1],"empty .",[1],"icon_search:before{content:\x22\x22;position:absolute;top:",[0,44],";left:",[0,44],";width:",[0,66],";height:",[0,66],";border:",[0,6]," solid #fff;border-radius:50%}\n.",[1],"wrapper .",[1],"empty .",[1],"icon_search:after{content:\x22\x22;position:absolute;top:",[0,118],";left:",[0,106],";width:",[0,34],";height:",[0,6],";background-color:#fff;border-radius:",[0,4],";-webkit-transform:rotate(45deg);transform:rotate(45deg)}\n.",[1],"wrapper .",[1],"empty .",[1],"tips{padding:",[0,20]," 0;font-size:",[0,32],";color:#666;text-align:center}\n.",[1],"wrapper .",[1],"empty .",[1],"tips wx-text{display:block}\n.",[1],"wrapper .",[1],"bottom_bar{position:fixed;display:-webkit-flex;display:flex;left:0;bottom:0;width:100vw;height:",[0,100],";line-height:1.5;-webkit-align-items:center;align-items:center;background-color:#fff;font-size:",[0,24],";z-index:101;padding-bottom:env(safe-area-inset-bottom)}\n.",[1],"wrapper .",[1],"bottom_bar_wrap{-webkit-flex:1;flex:1;margin:0 ",[0,20],";text-align:right;overflow:hidden;word-break:break-all;white-space:nowrap}\n.",[1],"wrapper .",[1],"bottom_bar_wrap .",[1],"subtotal{font-size:",[0,28],";color:#333;font-weight:700}\n.",[1],"wrapper .",[1],"bottom_bar_wrap .",[1],"subtotal .",[1],"price{color:#f2270c}\n.",[1],"wrapper .",[1],"bottom_bar_wrap .",[1],"subtotal .",[1],"weight{color:#666;font-size:",[0,24],";font-weight:400}\n.",[1],"wrapper .",[1],"bottom_bar_wrap .",[1],"tip{color:#666}\n.",[1],"wrapper .",[1],"bottom_bar_wrap .",[1],"tip .",[1],"price{color:#f2270c}\n.",[1],"wrapper .",[1],"bottom_bar_wrap .",[1],"tip .",[1],"icon_info{display:inline-block;vertical-align:middle;margin-top:",[0,-4],";margin-left:",[0,10],";width:",[0,24],";height:",[0,24],";background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYBAMAAAASWSDLAAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAAAkUExURUdwTGVlZWVlZWVlZWZmZmZmZmZmZmVlZWRkZGZmZmVlZWZmZsXITE0AAAALdFJOUwD3HneovljjJVNOB0ZTrgAAALdJREFUGNNjYGBgYDItFA9WYAADJu/dQLAFwlu40U2BI0VaDMRm3u0Bolp2GwDJ7M0Q1dbbgDqkgSKGQMy8UYGBZQtQVFoASHg7MGgLMUBkGBQ3MVg7MEABy2aG6AkwDudWhmqgZay7A0CWb2eQZgBxNoCkNoI5DNxQTnUDjANUBjYAzAEaADYazAEaDbKUdTfIOKClIOdAOEDngB0K9grQoQzZwggvoHoO6G1PBaYpEG+jBggiqAA+TjLrVHTKTwAAAABJRU5ErkJggg\x3d\x3d) no-repeat;background-size:",[0,24]," auto}\n.",[1],"wrapper .",[1],"bottom_bar .",[1],"back{-webkit-flex:0 0 auto;flex:0 0 auto;width:",[0,200],";line-height:",[0,78],";margin-right:",[0,20],";text-align:center;font-size:",[0,32],";color:#fff;border-radius:",[0,39],";background-image:linear-gradient(135deg,#f2140c,#f2270c 70%,#f24d0c);box-shadow:0 ",[0,6]," ",[0,12]," 0 rgba(255,65,66,.2)}\n.",[1],"wrapper .",[1],"banner_plus{height:",[0,141],"}\n.",[1],"wrapper .",[1],"banner_plus .",[1],"img{height:",[0,141],";width:",[0,750],"}\n.",[1],"xlist{padding-bottom:calc(",[0,100]," + env(safe-area-inset-bottom))}\n.",[1],"mod_msgbox_wrap .",[1],"close{padding:",[0,24],";position:absolute;top:0;right:0;z-index:2}\n.",[1],"mod_msgbox_wrap .",[1],"close:after{content:\x22\x22;display:block;width:",[0,40],";height:",[0,40],";background:url(https://img12.360buyimg.com/img/s24x24_jfs/t1/102164/6/11731/522/5e3d01bbEaa2ddf00/1ea9cbbff4b64bc2.png) 50% no-repeat;background-size:",[0,24]," auto}\n.",[1],"mod_msgbox_wrap .",[1],"btns{position:relative;display:-webkit-flex;display:flex;line-height:",[0,96],";padding:0 ",[0,20]," ",[0,30],"}\n.",[1],"mod_msgbox_wrap .",[1],"btns .",[1],"btn{display:block;position:relative;-webkit-flex:1;flex:1;width:unset;height:",[0,60],";line-height:",[0,60],";text-align:center;margin:0 ",[0,10],";font-size:",[0,28],";color:#333;background:#fff;border:",[0,2]," solid #ccc;border-radius:",[0,40],";box-shadow:0 ",[0,6]," ",[0,12]," 0 rgba(0,0,0,.05)}\n.",[1],"mod_msgbox_wrap .",[1],"btns .",[1],"btn:after,.",[1],"mod_msgbox_wrap .",[1],"btns .",[1],"btn:before{display:none}\n.",[1],"mod_msgbox_wrap .",[1],"btns .",[1],"btn.",[1],"btn_red{color:#fff;border:none;background-image:linear-gradient(135deg,#f2140c,#f2270c 70%,#f24d0c);box-shadow:0 ",[0,6]," ",[0,12]," 0 rgba(255,65,66,.2)}\n.",[1],"mod_msgbox_wrap.",[1],"freight .",[1],"content .",[1],"list .",[1],"freeshipping,.",[1],"mod_msgbox_wrap.",[1],"freight .",[1],"content .",[1],"row .",[1],"rule{color:#f2270c}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/freight_addon/index.wxss:1:3430)",{path:"./pages/freight_addon/index.wxss"});
}