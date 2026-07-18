var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['sub-tile/common/components/activity-record-coupon-card/index.json'] = {"component":true,"usingComponents":{"countdown":"../countdown/index","avatar":"../avatar/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/activity-record-float/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/avatar/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/big-sale-float/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/common-dialog/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/config-list/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/config-tabs/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/countdown/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/coupon-card/index.json'] = {"component":true,"usingComponents":{"lazyload-image":"../../../../components/lazyload-image/lazyload-image","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/coupon-dialog/index.json'] = {"component":true,"usingComponents":{"time-count":"../../../../components/time-count/index","drawn-dynamic":"../drawn-dynamic/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/customItem/index.json'] = {"component":true,"usingComponents":{"activity-record-coupon-card":"../activity-record-coupon-card/index","coupon-card":"../coupon-card/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/default-card/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/drawn-dynamic/index.json'] = {"component":true,"navigationStyle":"custom","usingComponents":{"bitc-image":"../../../../components/bitc-image/index","time-count":"../../../../components/time-count/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/gif-float/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/help-modal/style-1/index.json'] = {"component":true,"usingComponents":{"count-down":"../../countdown/index","default-card":"../../default-card/index","avatar":"../../avatar/index","toast":"../../../../../components/toast/toast","modal":"/components/modal/modal","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/help-modal/style-2/index.json'] = {"component":true,"usingComponents":{"count-down":"../../countdown/index","default-card":"../../default-card/index","avatar":"../../avatar/index","toast":"../../../../../components/toast/toast","modal":"/components/modal/modal","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/login-modal/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/near-poi-list-modal/index.json'] = {"component":true,"usingComponents":{"recomend-product":"../recomend-product/index","default-card":"../default-card/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/recomend-product/index.json'] = {"component":true,"usingComponents":{"poi-list":"../../../../new_components/poi-list/poi-list","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/rule-dialog/index.json'] = {"component":true,"usingComponents":{"common-dialog":"../common-dialog/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/team-banner/index.json'] = {"component":true,"usingComponents":{"team-coupon-card":"../team-coupon-card/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/team-coupon-card/index.json'] = {"component":true,"usingComponents":{"countdown":"../countdown/index","avatar":"../avatar/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/common/components/tile-list/index.json'] = {"component":true,"usingComponents":{"customItem":"../customItem/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-tile/tile-activity/index.json'] = {"navigationBarTextStyle":"black","navigationStyle":"custom","backgroundColor":"#f5f5f5","enablePullDownRefresh":true,"hideCapsuleButtons":true,"onReachBottomDistance":300,"usingComponents":{"location":"../../components/location/location","nav-bar":"../../components/nav-bar/index","lx-expose":"../../components/lx-expose/index","tile-container":"../../components/tile-src/components/tile-container/index","tile-act-tab":"../common/components/config-tabs/index","tile-act-rule":"../common/components/rule-dialog/index","tileList":"../common/components/tile-list/index","coupon-dialog":"../common/components/coupon-dialog/index","tile-act-help-style-1":"../common/components/help-modal/style-1/index","tile-act-help-style-2":"../common/components/help-modal/style-2/index","recomend-product":"../common/components/recomend-product/index","config-list":"../common/components/config-list/index","team-banner":"../common/components/team-banner/index","activity-record-float":"../common/components/activity-record-float/index","gif-float":"../common/components/gif-float/index","mach-custom-container":"../../components/mach-container/index","default-card":"../common/components/default-card/index","login-modal":"../common/components/login-modal/index","near-poi-list-modal":"../common/components/near-poi-list-modal/index","big-sale-float":"../common/components/big-sale-float/index","new-loading":"../../components/new-loading/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./sub-tile/common/components/coupon-card/index.wxml"]=["./pages/base-component/toast.wxml",];__WXML_DEP__["./sub-tile/common/components/coupon-dialog/index.wxml"]=["./pages/base-component/toast.wxml",];__WXML_DEP__["./sub-tile/common/components/help-modal/style-1/index.wxml"]=["./pages/base-component/toast.wxml","./sub-tile/common/components/help-modal/common/template/index.wxml",];__WXML_DEP__["./sub-tile/common/components/help-modal/style-2/index.wxml"]=["./pages/base-component/toast.wxml","./sub-tile/common/components/help-modal/common/template/index.wxml",];__WXML_DEP__["./sub-tile/tile-activity/index.wxml"]=["./components/page-loading/index.wxml","./pages/base-template.wxml","./sub-tile/common/tpl/abnormal-banner.wxml","./sub-tile/common/tpl/friend-assistance-list.wxml","./sub-tile/common/tpl/friend-assistance.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15 || [];
function gz$gwx15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_1)return __WXML_GLOBAL__.ops_cached.$gwx15_1
__WXML_GLOBAL__.ops_cached.$gwx15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'owner-button'])
Z([3,'help-user'])
Z([[7],[3,'memberList']])
Z([3,'index'])
Z([3,'user-box'])
Z([a,[3,'user-img '],[[2,'?:'],[[2,'&&'],[[6],[[6],[[7],[3,'team']],[3,'members']],[[7],[3,'index']]],[[6],[[6],[[6],[[7],[3,'team']],[3,'members']],[[7],[3,'index']]],[3,'avatar']]],[1,'user-border'],[1,'']]])
Z([[7],[3,'avatarWidth']])
Z([3,'0'])
Z([[2,'||'],[[2,'&&'],[[6],[[6],[[7],[3,'team']],[3,'members']],[[7],[3,'index']]],[[6],[[6],[[6],[[7],[3,'team']],[3,'members']],[[7],[3,'index']]],[3,'avatar']]],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'fail']],[1,'https://p0.meituan.net/ingee/144796106f3cbe32653ef03c650144136059.png'],[1,'https://p0.meituan.net/ingee/189aae7a786a090c0e4b977f458f37067188.png']]])
Z([a,[3,'width: '],z[6],[3,'rpx; height: '],z[6],[3,'rpx; border-radius: '],z[6],[3,'rpx']])
Z(z[6])
Z([[2,'&&'],[[2,'!'],[[6],[[6],[[7],[3,'team']],[3,'members']],[[7],[3,'index']]]],[[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'doing']]])
Z([[2,'&&'],[[2,'!'],[[6],[[6],[[7],[3,'team']],[3,'members']],[[7],[3,'index']]]],[[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'prepared']]])
Z([[2,'!=='],[[6],[[7],[3,'team']],[3,'status']],[1,'fail']])
Z([3,'owner-coupon'])
Z([3,'hb-container'])
Z([3,'price-box'])
Z([[2,'!=='],[[6],[[6],[[7],[3,'team']],[3,'leaderCoupon']],[3,'couponType']],[1,'discount']])
Z([[2,'==='],[[6],[[6],[[7],[3,'team']],[3,'leaderCoupon']],[3,'couponType']],[1,'discount']])
Z([3,'hb-con'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'prepared']],[[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'doing']]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'team']],[3,'leaderCoupon']],[3,'subDesc']],[[2,'==='],[[6],[[6],[[7],[3,'team']],[3,'leaderCoupon']],[3,'couponType']],[1,'discount']]])
Z([3,'hb-time m-top-10'])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'doing']],[[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'fail']]],[[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'prepared']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'success']],[[2,'==='],[[6],[[6],[[7],[3,'team']],[3,'leaderCoupon']],[3,'couponStatus']],[1,'online']]])
Z([3,'count-down'])
Z([3,'#575859'])
Z([3,'后失效'])
Z([[6],[[6],[[7],[3,'team']],[3,'leaderCoupon']],[3,'etime']])
Z([3,'22'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'success']],[[2,'!=='],[[6],[[6],[[7],[3,'team']],[3,'leaderCoupon']],[3,'couponStatus']],[1,'online']]],[[7],[3,'endTime']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'success']],[[2,'||'],[[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'team']],[3,'leaderCoupon']],[3,'couponStatus']],[1,'online']],[[2,'==='],[[6],[[6],[[7],[3,'team']],[3,'leaderCoupon']],[3,'couponStatus']],[1,'used']]],[[2,'==='],[[6],[[6],[[7],[3,'team']],[3,'leaderCoupon']],[3,'couponStatus']],[1,'expired']]]])
Z([3,'owner-coupon-style-2'])
Z([3,'hb-container hb-container-style-2'])
Z([3,'hb-left hb-left-style-2'])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[21])
Z(z[31])
Z([3,'help-coupon-style-1'])
Z([3,'visitor-hb'])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[21])
Z([3,'help-coupon-style-2'])
Z([3,'visitor-hb-style-2'])
Z(z[19])
Z([[6],[[6],[[7],[3,'team']],[3,'leaderCoupon']],[3,'subDesc']])
Z([[6],[[7],[3,'team']],[3,'bottomText']])
Z(z[16])
Z(z[17])
Z(z[18])
Z([3,'visitor-module'])
Z([3,'visitor-container-box'])
Z([3,'visitor-container'])
Z([[6],[[7],[3,'team']],[3,'failText']])
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'team']],[3,'followerCoupons']],[[6],[[6],[[7],[3,'team']],[3,'followerCoupons']],[3,'length']]],[[6],[[7],[3,'team']],[3,'canStart']]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'team']],[3,'isMember']]],[[2,'!'],[[6],[[7],[3,'team']],[3,'isJoined']]]],[[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'doing']]]])
Z([[2,'&&'],[[6],[[7],[3,'team']],[3,'followerCoupons']],[[2,'==='],[[6],[[6],[[7],[3,'team']],[3,'followerCoupons']],[3,'length']],[1,1]]])
Z(z[41])
Z(z[16])
Z([[2,'!=='],[[6],[[6],[[6],[[7],[3,'team']],[3,'followerCoupons']],[1,0]],[3,'couponType']],[1,'discount']])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'team']],[3,'followerCoupons']],[1,0]],[3,'couponType']],[1,'discount']])
Z(z[19])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'team']],[3,'followerCoupons']],[1,0]],[3,'couponType']],[1,'discount']],[[6],[[6],[[6],[[7],[3,'team']],[3,'followerCoupons']],[1,0]],[3,'subDesc']]])
Z([[6],[[6],[[6],[[7],[3,'team']],[3,'followerCoupons']],[1,0]],[3,'etime']])
Z([3,'count-down m-top-10'])
Z([3,'#222426'])
Z(z[27])
Z(z[66])
Z([3,'28'])
Z([[2,'&&'],[[6],[[7],[3,'team']],[3,'followerCoupons']],[[2,'>'],[[6],[[6],[[7],[3,'team']],[3,'followerCoupons']],[3,'length']],[1,1]]])
Z([[6],[[7],[3,'team']],[3,'followerCoupons']])
Z(z[3])
Z(z[16])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'couponType']],[1,'discount']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'couponType']],[1,'discount']])
Z([[2,'&&'],[[6],[[7],[3,'team']],[3,'leaderCoupon']],[[2,'||'],[[6],[[7],[3,'team']],[3,'canStart']],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'team']],[3,'isMember']]],[[2,'!'],[[6],[[7],[3,'team']],[3,'isJoined']]]],[[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'doing']]]]])
Z([[2,'==='],[[6],[[7],[3,'userGroup']],[3,'coupon_list_style_group']],[1,'group_A2']])
Z([[8],'team',[[7],[3,'team']]])
Z(z[46])
Z(z[80])
Z(z[40])
Z([3,'owner-img'])
Z([3,'90'])
Z(z[7])
Z([[6],[[6],[[7],[3,'team']],[3,'leader']],[3,'avatar']])
Z(z[85])
Z([[7],[3,'showPop']])
Z(z[80])
Z([3,'help-pop'])
Z(z[91])
Z([3,''])
Z(z[91])
Z([3,'help-pop-content'])
Z([3,'pop-owner-img'])
Z(z[85])
Z(z[7])
Z(z[87])
Z(z[85])
Z([3,'help-pop-price-box'])
Z(z[17])
Z(z[18])
Z([3,'default'])
Z([3,'defaultCardBtnClick'])
Z([3,'tileActivityContainerOnMessage'])
Z([3,'long'])
Z([[2,'?:'],[[12],[[6],[[7],[3,'utils']],[3,'isGoHome']],[[5],[[7],[3,'team']]]],[1,'逛逛超市商家'],[1,'查看更多活动']])
Z([[2,'?:'],[[12],[[6],[[7],[3,'utils']],[3,'isGoHome']],[[5],[[7],[3,'team']]]],[1,'home'],[1,'list']])
Z([3,'center'])
Z([[12],[[6],[[7],[3,'utils']],[3,'getDefaultCardTexts']],[[5],[[7],[3,'team']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_1);return __WXML_GLOBAL__.ops_cached.$gwx15_1
}
function gz$gwx15_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_2)return __WXML_GLOBAL__.ops_cached.$gwx15_2
__WXML_GLOBAL__.ops_cached.$gwx15_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'tileActivityContainer']],[3,'invalidAct']])
Z([[2,'==='],[[7],[3,'activityType']],[1,'friendHistory']])
Z([3,'tileActivityContainerOnMessage'])
Z([3,'short'])
Z([3,'立即参与'])
Z([3,'list'])
Z([3,'left'])
Z([[4],[[5],[1,'还没有记录，快去参与活动吧']]])
Z([[2,'==='],[[7],[3,'activityType']],[1,'friendNearPoi']])
Z(z[2])
Z([3,'long'])
Z([3,'查看更多活动'])
Z(z[5])
Z([3,'center'])
Z([[4],[[5],[1,'抱歉，附近可用商品被抢光了']]])
Z([[2,'!'],[[7],[3,'hasLogin']]])
Z(z[2])
Z(z[10])
Z([3,'立即登录'])
Z([3,'login'])
Z(z[13])
Z([[4],[[5],[1,'登录即可查看附近可参与活动']]])
Z(z[2])
Z(z[10])
Z([3,'逛逛超市商家'])
Z([3,'home'])
Z(z[13])
Z([[4],[[5],[1,'抱歉，附近没有可参与活动']]])
Z([[2,'&&'],[[6],[[7],[3,'tileActivityContainer']],[3,'showLoginModule']],[[2,'!'],[[7],[3,'hasLogin']]]])
Z([3,'tileActivityContainerOnLXEvent'])
Z(z[2])
Z([[7],[3,'ACTIVITY_LOGIN_MODAL']])
Z([[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITY_LOGIN_MODAL']]],[3,'data']])
Z([[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITY_LOGIN_MODAL']]],[3,'props_data']])
Z([[7],[3,'showNoLoc']])
Z(z[2])
Z(z[10])
Z([3,'去开启'])
Z([3,'address'])
Z([3,'right'])
Z([[4],[[5],[[5],[1,'为给你推荐附近免费领券活动']],[1,'请开启位置授权']]])
Z([[6],[[7],[3,'tileActivityContainer']],[3,'canShowBackUp']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[2])
Z(z[10])
Z(z[11])
Z(z[5])
Z(z[13])
Z(z[14])
Z(z[2])
Z(z[10])
Z(z[24])
Z(z[25])
Z(z[13])
Z(z[27])
})(__WXML_GLOBAL__.ops_cached.$gwx15_2);return __WXML_GLOBAL__.ops_cached.$gwx15_2
}
function gz$gwx15_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_3)return __WXML_GLOBAL__.ops_cached.$gwx15_3
__WXML_GLOBAL__.ops_cached.$gwx15_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tileActivityContainerOnMessage'])
Z([[7],[3,'ACTIVITYTAB']])
Z([[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYTAB']]],[3,'data']])
Z([[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYTAB']]],[3,'props_data']])
Z([[7],[3,'activityType']])
Z([3,'tileActivityContainerOnLXEvent'])
Z(z[0])
Z([[7],[3,'ACTIVITY_TEAM_BANNER']])
Z([[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITY_TEAM_BANNER']]],[3,'data']])
Z([[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITY_TEAM_BANNER']]],[3,'props_data']])
Z([[6],[[7],[3,'tileActivityContainer']],[3,'user_group']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_3);return __WXML_GLOBAL__.ops_cached.$gwx15_3
}
function gz$gwx15_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_4)return __WXML_GLOBAL__.ops_cached.$gwx15_4
__WXML_GLOBAL__.ops_cached.$gwx15_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYRULE']]])
Z([3,'tileActivityContainerOnLXEvent'])
Z([3,'tileActivityContainerOnMessage'])
Z([[7],[3,'ACTIVITYRULE']])
Z([[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYRULE']]],[3,'data']])
Z([[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYRULE']]],[3,'props_data']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITY_RECORD_FLOAT']]],[[7],[3,'hasLogin']]])
Z(z[1])
Z(z[2])
Z([[7],[3,'ACTIVITY_RECORD_FLOAT']])
Z([[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITY_RECORD_FLOAT']]],[3,'data']])
Z([[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITY_RECORD_FLOAT']]],[3,'props_data']])
Z([[7],[3,'ACTIVITY_ROO_FLOAT']])
Z([[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITY_ROO_FLOAT']]],[3,'data']])
Z([[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITY_ROO_FLOAT']]],[3,'props_data']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'pageLoading']],[3,'show']]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'tileActivityContainer']],[3,'user_group']]],[[2,'!=='],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'user_group']],[3,'leader_instance_group']],[1,'group_B1']]]],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYHELP']]]],[[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYHELP']]],[3,'activityUuid']]])
Z(z[1])
Z(z[2])
Z([[7],[3,'ACTIVITYHELP']])
Z([[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYHELP']]])
Z([[6],[[7],[3,'tileActivityContainer']],[3,'user_group']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'pageLoading']],[3,'show']]],[[2,'&&'],[[6],[[7],[3,'tileActivityContainer']],[3,'user_group']],[[2,'==='],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'user_group']],[3,'leader_instance_group']],[1,'group_B1']]]],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYHELP']]]],[[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYHELP']]],[3,'activityUuid']]])
Z(z[1])
Z(z[2])
Z(z[18])
Z(z[19])
Z(z[20])
Z([[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'BIG_SALE_FLOAT']]])
Z(z[1])
Z(z[2])
Z([[7],[3,'showCouponDialog']])
Z([3,'main,sub_meituan,sub_waimai'])
Z([[7],[3,'BIG_SALE_FLOAT']])
Z([[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'BIG_SALE_FLOAT']]],[3,'data']])
Z([[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'BIG_SALE_FLOAT']]],[3,'props_data']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_4);return __WXML_GLOBAL__.ops_cached.$gwx15_4
}
__WXML_GLOBAL__.ops_set.$gwx15=z;
__WXML_GLOBAL__.ops_init.$gwx15=true;
var nv_require=function(){var nnm={"p_./sub-tile/common/components/config-list/list-relative-top.wxs":np_0,"p_./sub-tile/common/components/customItem/wxs/judge-status.wxs":np_1,"p_./sub-tile/common/components/help-modal/wxs/utils.wxs":np_2,"p_./sub-tile/common/wxs/modal-bg-image.wxs":np_3,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./sub-tile/common/components/config-list/index.wxml']={};
f_['./sub-tile/common/components/config-list/index.wxml']['utils'] =f_['./sub-tile/common/wxs/modal-bg-image.wxs'] || nv_require("p_./sub-tile/common/wxs/modal-bg-image.wxs");
f_['./sub-tile/common/components/config-list/index.wxml']['utils']();
f_['./sub-tile/common/components/config-list/index.wxml']['listRelativeTop'] =f_['./sub-tile/common/components/config-list/list-relative-top.wxs'] || nv_require("p_./sub-tile/common/components/config-list/list-relative-top.wxs");
f_['./sub-tile/common/components/config-list/index.wxml']['listRelativeTop']();

f_['./sub-tile/common/components/config-list/list-relative-top.wxs'] = nv_require("p_./sub-tile/common/components/config-list/list-relative-top.wxs");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_a,nv_b){return("friendAssistanceList" !== nv_a || nv_b && 0 < nv_b.nv_length ? "0rpx":"-30rpx")});return nv_module.nv_exports;}

f_['./sub-tile/common/components/customItem/index.wxml']={};
f_['./sub-tile/common/components/customItem/index.wxml']['judge'] =f_['./sub-tile/common/components/customItem/wxs/judge-status.wxs'] || nv_require("p_./sub-tile/common/components/customItem/wxs/judge-status.wxs");
f_['./sub-tile/common/components/customItem/index.wxml']['judge']();

f_['./sub-tile/common/components/customItem/wxs/judge-status.wxs'] = nv_require("p_./sub-tile/common/components/customItem/wxs/judge-status.wxs");
function np_1(){var nv_module={nv_exports:{}};function nv_getStatus(nv_a,nv_b){return("doing" === nv_a || "fail" === nv_a ? nv_a:nv_a + "_" + nv_b)};nv_module.nv_exports = ({nv_getStatus:nv_getStatus,});return nv_module.nv_exports;}

f_['./sub-tile/common/components/help-modal/common/template/index.wxml']={};
f_['./sub-tile/common/components/help-modal/common/template/index.wxml']['utils'] =f_['./sub-tile/common/components/help-modal/wxs/utils.wxs'] || nv_require("p_./sub-tile/common/components/help-modal/wxs/utils.wxs");
f_['./sub-tile/common/components/help-modal/common/template/index.wxml']['utils']();

f_['./sub-tile/common/components/help-modal/wxs/utils.wxs'] = nv_require("p_./sub-tile/common/components/help-modal/wxs/utils.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_getTextList = (function (nv_a){return(nv_a.nv_split("#"))});var nv_isGoHome = (function (nv_a){return(nv_a.nv_fallBack.nv_listEmpty && "locationNotMatch" !== nv_a.nv_fallBack.nv_type)});var nv_getDefaultCardTexts = (function (nv_a){return(({nv_activityEnd:["活动已结束"],nv_teamEnd:["队伍已过期"],nv_locationNotMatch:["抱歉，您当前位置不在活动范围内"],})[((nt_0=(nv_a.nv_fallBack.nv_type),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])});nv_module.nv_exports = ({nv_getTextList:nv_getTextList,nv_getDefaultCardTexts:nv_getDefaultCardTexts,nv_isGoHome:nv_isGoHome,});return nv_module.nv_exports;}

f_['./sub-tile/common/wxs/modal-bg-image.wxs'] = nv_require("p_./sub-tile/common/wxs/modal-bg-image.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_couponOrMoneyBgImage = (function (nv_a,nv_b){var nv_c = "";return("money" === nv_b ? nv_c = nv_a.nv_hbBgImage || "":"coupon" == nv_b && (nv_c = nv_a.nv_ticketBgImage || "") , nv_c)});var nv_listBgImage = (function (nv_a,nv_b){var nv_c = nv_a && nv_a.nv_listHeaderImgUrl || "";return(nv_c = nv_couponOrMoneyBgImage(nv_a,nv_b) || nv_c , nv_c)});nv_module.nv_exports = ({nv_couponOrMoneyBgImage:nv_couponOrMoneyBgImage,nv_listBgImage:nv_listBgImage,});return nv_module.nv_exports;}

var x=['./sub-tile/common/components/help-modal/common/template/index.wxml','./sub-tile/common/tpl/abnormal-banner.wxml','./sub-tile/common/tpl/friend-assistance-list.wxml','./sub-tile/common/tpl/friend-assistance.wxml'];d_[x[0]]={}
d_[x[0]]["owner-button"]=function(e,s,r,gg){
var z=gz$gwx15_1()
var b=x[0]+':owner-button'
r.wxVkey=b
gg.f=$gdc(f_["./sub-tile/common/components/help-modal/common/template/index.wxml"],"",1)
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
d_[x[0]]["help-user"]=function(e,s,r,gg){
var z=gz$gwx15_1()
var b=x[0]+':help-user'
r.wxVkey=b
gg.f=$gdc(f_["./sub-tile/common/components/help-modal/common/template/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_n('view')
_rz(z,oH,'class',4,fE,oD,gg)
var aL=_mz(z,'avatar',['class',5,'height',1,'marginRight',2,'src',3,'style',4,'width',5],[],fE,oD,gg)
_(oH,aL)
var cI=_v()
_(oH,cI)
if(_oz(z,11,fE,oD,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,12,fE,oD,gg)){oJ.wxVkey=1
}
var lK=_v()
_(oH,lK)
if(_oz(z,13,fE,oD,gg)){lK.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
_(cF,oH)
return cF
}
oB.wxXCkey=4
_2z(z,2,xC,e,s,gg,oB,'item','index','index')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["owner-coupon"]=function(e,s,r,gg){
var z=gz$gwx15_1()
var b=x[0]+':owner-coupon'
r.wxVkey=b
gg.f=$gdc(f_["./sub-tile/common/components/help-modal/common/template/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',15,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',16,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,17,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,18,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
var hG=_n('view')
_rz(z,hG,'class',19,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,20,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,21,e,s,gg)){cI.wxVkey=1
}
var oJ=_n('view')
_rz(z,oJ,'class',22,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,23,e,s,gg)){lK.wxVkey=1
}
else if(_oz(z,24,e,s,gg)){lK.wxVkey=2
var aL=_mz(z,'count-down',['class',25,'color',1,'endText',2,'expireTime',3,'fontSize',4],[],e,s,gg)
_(lK,aL)
}
else if(_oz(z,30,e,s,gg)){lK.wxVkey=3
}
lK.wxXCkey=1
lK.wxXCkey=3
_(hG,oJ)
oH.wxXCkey=1
cI.wxXCkey=1
_(oB,hG)
var xC=_v()
_(oB,xC)
if(_oz(z,31,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["owner-coupon-style-2"]=function(e,s,r,gg){
var z=gz$gwx15_1()
var b=x[0]+':owner-coupon-style-2'
r.wxVkey=b
gg.f=$gdc(f_["./sub-tile/common/components/help-modal/common/template/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',33,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',34,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',35,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,36,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,37,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,38,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,39,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["help-coupon-style-1"]=function(e,s,r,gg){
var z=gz$gwx15_1()
var b=x[0]+':help-coupon-style-1'
r.wxVkey=b
gg.f=$gdc(f_["./sub-tile/common/components/help-modal/common/template/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',41,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',42,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,43,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,44,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,45,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["help-coupon-style-2"]=function(e,s,r,gg){
var z=gz$gwx15_1()
var b=x[0]+':help-coupon-style-2'
r.wxVkey=b
gg.f=$gdc(f_["./sub-tile/common/components/help-modal/common/template/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',47,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',48,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,49,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,50,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
var cF=_n('view')
_rz(z,cF,'class',51,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,52,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,53,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(oB,cF)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["visitor-module"]=function(e,s,r,gg){
var z=gz$gwx15_1()
var b=x[0]+':visitor-module'
r.wxVkey=b
gg.f=$gdc(f_["./sub-tile/common/components/help-modal/common/template/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var xC=_n('view')
_rz(z,xC,'class',55,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',56,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,57,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,58,e,s,gg)){cF.wxVkey=1
var hG=_v()
_(cF,hG)
if(_oz(z,59,e,s,gg)){hG.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',60,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',61,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,62,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,63,e,s,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(oH,cI)
var aL=_n('view')
_rz(z,aL,'class',64,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,65,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,66,e,s,gg)){eN.wxVkey=1
var bO=_mz(z,'count-down',['class',67,'color',1,'endText',2,'expireTime',3,'fontSize',4],[],e,s,gg)
_(eN,bO)
}
tM.wxXCkey=1
eN.wxXCkey=1
eN.wxXCkey=3
_(oH,aL)
_(hG,oH)
}
else if(_oz(z,72,e,s,gg)){hG.wxVkey=2
var oP=_v()
_(hG,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_n('view')
_rz(z,oV,'class',75,fS,oR,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,76,fS,oR,gg)){cW.wxVkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,77,fS,oR,gg)){oX.wxVkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
_(cT,oV)
return cT
}
oP.wxXCkey=2
_2z(z,73,xQ,e,s,gg,oP,'item','index','index')
}
else if(_oz(z,78,e,s,gg)){hG.wxVkey=3
var lY=_v()
_(hG,lY)
if(_oz(z,79,e,s,gg)){lY.wxVkey=1
var aZ=_v()
_(lY,aZ)
var t1=_oz(z,81,e,s,gg)
var e2=_gd(x[0],t1,e_,d_)
if(e2){
var b3=_1z(z,80,e,s,gg) || {}
var cur_globalf=gg.f
aZ.wxXCkey=3
e2(b3,b3,aZ,gg)
gg.f=cur_globalf
}
else _w(t1,x[0],1,12141)
}
else{lY.wxVkey=2
var o4=_v()
_(lY,o4)
var x5=_oz(z,83,e,s,gg)
var o6=_gd(x[0],x5,e_,d_)
if(o6){
var f7=_1z(z,82,e,s,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[0],1,12211)
}
lY.wxXCkey=1
}
hG.wxXCkey=1
hG.wxXCkey=3
}
fE.wxXCkey=1
cF.wxXCkey=1
cF.wxXCkey=3
_(xC,oD)
var c8=_mz(z,'avatar',['class',84,'height',1,'marginRight',2,'src',3,'width',4],[],e,s,gg)
_(xC,c8)
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,89,e,s,gg)){oB.wxVkey=1
var h9=_v()
_(oB,h9)
var o0=_oz(z,91,e,s,gg)
var cAB=_gd(x[0],o0,e_,d_)
if(cAB){
var oBB=_1z(z,90,e,s,gg) || {}
var cur_globalf=gg.f
h9.wxXCkey=3
cAB(oBB,oBB,h9,gg)
gg.f=cur_globalf
}
else _w(o0,x[0],1,12846)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["help-pop"]=function(e,s,r,gg){
var z=gz$gwx15_1()
var b=x[0]+':help-pop'
r.wxVkey=b
gg.f=$gdc(f_["./sub-tile/common/components/help-modal/common/template/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtouchmove',93,'class',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',95,e,s,gg)
var oD=_mz(z,'avatar',['class',96,'height',1,'marginRight',2,'src',3,'width',4],[],e,s,gg)
_(xC,oD)
var fE=_n('view')
_rz(z,fE,'class',101,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,102,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,103,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,fE)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["default"]=function(e,s,r,gg){
var z=gz$gwx15_1()
var b=x[0]+':default'
r.wxVkey=b
gg.f=$gdc(f_["./sub-tile/common/components/help-modal/common/template/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'default-card',['bind:btnClick',105,'bind:message',1,'btnMode',2,'btnText',3,'clickMode',4,'picMode',5,'texts',6],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx15_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx15_2()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'default-card',['bind:message',2,'btnMode',1,'btnText',2,'clickMode',3,'picMode',4,'texts',5],[],e,s,gg)
_(oD,fE)
}
else if(_oz(z,8,e,s,gg)){oD.wxVkey=2
var cF=_mz(z,'default-card',['bind:message',9,'btnMode',1,'btnText',2,'clickMode',3,'picMode',4,'texts',5],[],e,s,gg)
_(oD,cF)
}
else if(_oz(z,15,e,s,gg)){oD.wxVkey=3
var hG=_mz(z,'default-card',['bind:message',16,'btnMode',1,'btnText',2,'clickMode',3,'picMode',4,'texts',5],[],e,s,gg)
_(oD,hG)
}
else{oD.wxVkey=4
var oH=_mz(z,'default-card',['bind:message',22,'btnMode',1,'btnText',2,'clickMode',3,'picMode',4,'texts',5],[],e,s,gg)
_(oD,oH)
}
oD.wxXCkey=1
oD.wxXCkey=3
oD.wxXCkey=3
oD.wxXCkey=3
oD.wxXCkey=3
}
else if(_oz(z,28,e,s,gg)){xC.wxVkey=2
var cI=_mz(z,'login-modal',['bind:lx',29,'bind:message',1,'slot',2,'tileData',3,'tileProps',4],[],e,s,gg)
_(xC,cI)
}
else if(_oz(z,34,e,s,gg)){xC.wxVkey=3
var oJ=_mz(z,'default-card',['bind:message',35,'btnMode',1,'btnText',2,'clickMode',3,'picMode',4,'texts',5],[],e,s,gg)
_(xC,oJ)
}
else if(_oz(z,41,e,s,gg)){xC.wxVkey=4
var lK=_v()
_(xC,lK)
if(_oz(z,42,e,s,gg)){lK.wxVkey=1
var aL=_mz(z,'default-card',['bind:message',43,'btnMode',1,'btnText',2,'clickMode',3,'picMode',4,'texts',5],[],e,s,gg)
_(lK,aL)
}
else if(_oz(z,49,e,s,gg)){lK.wxVkey=2
var tM=_mz(z,'default-card',['bind:message',50,'btnMode',1,'btnText',2,'clickMode',3,'picMode',4,'texts',5],[],e,s,gg)
_(lK,tM)
}
else{lK.wxVkey=3
var eN=_mz(z,'default-card',['bind:message',56,'btnMode',1,'btnText',2,'clickMode',3,'picMode',4,'texts',5],[],e,s,gg)
_(lK,eN)
}
lK.wxXCkey=1
lK.wxXCkey=3
lK.wxXCkey=3
lK.wxXCkey=3
}
xC.wxXCkey=1
xC.wxXCkey=3
xC.wxXCkey=3
xC.wxXCkey=3
xC.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx15_3()
var oP=_mz(z,'tile-act-tab',['bind:message',0,'slot',1,'tileData',1,'tileProps',2],[],e,s,gg)
_(r,oP)
var xQ=_mz(z,'team-banner',['activityType',4,'bind:lx',1,'bind:message',2,'slot',3,'tileData',4,'tileProps',5,'userGroup',6],[],e,s,gg)
_(r,xQ)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx15_4()
var fS=_v()
_(r,fS)
if(_oz(z,0,e,s,gg)){fS.wxVkey=1
var oX=_mz(z,'tile-act-rule',['bind:lx',1,'bind:message',1,'slot',2,'tileData',3,'tileProps',4],[],e,s,gg)
_(fS,oX)
}
var cT=_v()
_(r,cT)
if(_oz(z,6,e,s,gg)){cT.wxVkey=1
var lY=_mz(z,'activity-record-float',['bind:lx',7,'bind:message',1,'slot',2,'tileData',3,'tileProps',4],[],e,s,gg)
_(cT,lY)
}
var aZ=_mz(z,'gif-float',['slot',12,'tileData',1,'tileProps',2],[],e,s,gg)
_(r,aZ)
var hU=_v()
_(r,hU)
if(_oz(z,15,e,s,gg)){hU.wxVkey=1
var t1=_mz(z,'tile-act-help-style-1',['bind:lx',16,'bind:message',1,'slot',2,'team',3,'userGroup',4],[],e,s,gg)
_(hU,t1)
}
var oV=_v()
_(r,oV)
if(_oz(z,21,e,s,gg)){oV.wxVkey=1
var e2=_mz(z,'tile-act-help-style-2',['bind:lx',22,'bind:message',1,'slot',2,'team',3,'userGroup',4],[],e,s,gg)
_(oV,e2)
}
var cW=_v()
_(r,cW)
if(_oz(z,27,e,s,gg)){cW.wxVkey=1
var b3=_mz(z,'big-sale-float',['bind:lx',28,'bind:message',1,'hide',2,'packageType',3,'slot',4,'tileData',5,'tileProps',6],[],e,s,gg)
_(cW,b3)
}
fS.wxXCkey=1
fS.wxXCkey=3
cT.wxXCkey=1
cT.wxXCkey=3
hU.wxXCkey=1
hU.wxXCkey=3
oV.wxXCkey=1
oV.wxXCkey=3
cW.wxXCkey=1
cW.wxXCkey=3
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/help-modal/common/template/index.wxml'] = [$gwx15, './sub-tile/common/components/help-modal/common/template/index.wxml'];else __wxAppCode__['sub-tile/common/components/help-modal/common/template/index.wxml'] = $gwx15( './sub-tile/common/components/help-modal/common/template/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/tpl/abnormal-banner.wxml'] = [$gwx15, './sub-tile/common/tpl/abnormal-banner.wxml'];else __wxAppCode__['sub-tile/common/tpl/abnormal-banner.wxml'] = $gwx15( './sub-tile/common/tpl/abnormal-banner.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/tpl/friend-assistance-list.wxml'] = [$gwx15, './sub-tile/common/tpl/friend-assistance-list.wxml'];else __wxAppCode__['sub-tile/common/tpl/friend-assistance-list.wxml'] = $gwx15( './sub-tile/common/tpl/friend-assistance-list.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/tpl/friend-assistance.wxml'] = [$gwx15, './sub-tile/common/tpl/friend-assistance.wxml'];else __wxAppCode__['sub-tile/common/tpl/friend-assistance.wxml'] = $gwx15( './sub-tile/common/tpl/friend-assistance.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-tile/common/components/activity-record-coupon-card/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;exports.default={doing:{hasMark:!0,hasCountdown:!0,btnBgMode:"light",btnText:"继续邀请",hasWaterMark:!1,waterMark:""},success_online:{hasMark:!1,hasCountdown:!0,btnBgMode:"light",btnText:"立即使用",hasWaterMark:!1,waterMark:""},success_used:{hasMark:!1,hasCountdown:!1,btnBgMode:"dark",btnText:"助力成功",hasWaterMark:!0,waterMark:"https://p1.meituan.net/waimaiwxapp/28150de1678dd4150261a752ea8f35584717.png"},success_offline:{hasMark:!1,hasCountdown:!1,btnBgMode:"dark",btnText:"助力成功",hasWaterMark:!0,waterMark:"https://p0.meituan.net/waimaiwxapp/f53643da4c89864736597d84d4fc0fc14769.png"},success_expired:{hasMark:!1,hasCountdown:!1,btnBgMode:"dark",btnText:"助力成功",hasWaterMark:!0,waterMark:"https://p1.meituan.net/waimaiwxapp/466eea86de0975c31279b35ad626e3f74774.png"},success_frozen:{hasMark:!1,hasCountdown:!1,btnBgMode:"dark",btnText:"助力成功",hasWaterMark:!0,waterMark:"https://p0.meituan.net/waimaiwxapp/732420ba025e5d516beabb74085786332411.png"},fail:{hasMark:!1,hasCountdown:!1,btnBgMode:"dark",btnText:"助力失败",hasWaterMark:!1,waterMark:""},miss:{hasMark:!1,hasCountdown:!1,btnBgMode:"dark",btnText:"未命中",hasWaterMark:!1,waterMark:""}};
},{isPage:false,isComponent:false,currentFile:'sub-tile/common/components/activity-record-coupon-card/config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-tile/common/components/help-modal/common/behavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../../adapter/index.js"),r=require("../../../../../utils/nav.js"),s=require("../../../js/constants.js"),o=e(require("../../../../../utils/throttle.js")),n=e(require("../../../../../utils/business/errorInfoReport.js")),d=require("../../../../../api/index.js").joinTeam,c=require("../../../../../utils/format-time.js");module.exports=Behavior({properties:{team:{type:Object,value:{},observer:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!e.activityUuid||!t.activityUuid||e.isLeader||e.isJoined===t.isJoined&&e.isMember===t.isMember||(this.modalViewLxReport(),this.buttonViewLxReport(),this.hasShowNearPoiBtn=!1,this.nearPoiBtnView(),e.isLeader||!e.isJoined&&!e.isMember&&"doing"===e.status||e.canStart||e.followerCoupons&&0!==e.followerCoupons.length||e.fallBack&&e.fallBack.type||this.triggerEvent("message",{type:"showBackUp",payload:{stype:s.ACTIVITY_TILE_MODULES.ACTIVITYHELP,changeState:!0}})),e.id&&!t.id&&t.activityUuid){var i=e.leaderCoupon&&e.leaderCoupon.etime;this.setData({endTime:i?c(i,"yyyy.MM.dd"):null,shareOptions:{teamId:e.id,activityUuid:e.activityUuid,activityType:"friendAssistance"}})}}},userGroup:{type:Object,value:{}}},data:{endTime:null,shareOptions:null,memberList:[],showPop:!1},attached:function(){this.isInit=!0,this.modalViewLxReport(),this.buttonViewLxReport(),this.hasShowNearPoiBtn=!1,this.nearPoiBtnView(),this.parseData(this.data.team),this.verifyActivityAsync=this.verifyActivity(),this.handleShowPop()},methods:{parseData:function(e){var t=e||{},i=t.activityUuid,a=t.leaderCoupon,r=t.id,o=t.isLeader,n=t.isJoined,d=t.status;if(i){r&&this.triggerEvent("message",{type:"shareMessage",payload:{routeOptions:{teamId:r,activityUuid:i,activityType:"friendAssistance"}}});var u=a&&a.etime;this.setData({endTime:u?c(u,"yyyy.MM.dd"):null,shareOptions:{teamId:r,activityUuid:i,activityType:"friendAssistance"},memberList:this.getMembers(e.memberLimit)}),!this.isInit||o||!n&&"doing"===d||this.triggerEvent("message",{type:"joinStatus"}),o||!n&&"doing"===d||e.canStart||e.followerCoupons&&0!==e.followerCoupons.length||e.fallBack&&e.fallBack.type||this.triggerEvent("message",{type:"showBackUp",payload:{stype:s.ACTIVITY_TILE_MODULES.ACTIVITYHELP,changeState:!0}}),this.isInit=!1}},getMembers:function(e){for(var t=[],i=0;i<e;i++)t.push({});return t},getProgressState:function(){var e=this.data.team||{},t=e.isLeader,i=e.status,a=e.isMember,r=e.fallBack,s=e.isJoined,o=e.canStart;return r&&"activityEnd"===r.type?7:r&&"teamEnd"===r.type?8:r&&"locationNotMatch"===r.type?9:t?{doing:1,success:2,fail:3,prepared:0}[i]:a||s||"doing"!==i?o?5:6:4},modalViewLxReport:function(){var e=this.data.team||{},t=e.isLeader,i={type:"view",bid:"b_waimai_ps3v4h2z_mv",valLab:{activity_id:e.activityUuid,task_id:e.id||-999,progress_state:this.getProgressState(),activity_user_type:t?"owner":"guest"}};this.triggerEvent("lx",i)},buttonViewLxReport:function(){var e=this.data.team||{},t=e.isLeader,i=e.status,a=e.activityUuid,r=e.id,s=e.isMember,o=e.canStart,n=e.isJoined,d=e.leaderCoupon,c=e.followerCoupons,u=e.fallBack,p=(d||{}).couponStatus;if((!t||"success"!==i||"online"===p||o)&&(!t||"fail"!==i||o)&&(t||!s&&!n||c&&0!==c.length||o)){var l=-999,h=!1;u&&u.type?l=u.listEmpty&&"locationNotMatch"!==u.type?11:12:t?"prepared"===i?l=0:"doing"===i?l=2:"success"===i&&"online"===p&&o?h=!0:"success"===i&&"online"===p?l=4:o&&(l=6):s||n||"doing"!==i?c&&c.length?l=9:o&&(l=8):l=7;var v={type:"view",bid:"b_waimai_x2oi48bt_mv",valLab:{activity_id:a,btn_type:l,task_id:r||-999,progress_state:this.getProgressState()}};if(h)try{v.valLab.btn_type=3,this.triggerEvent("lx",JSON.parse(JSON.stringify(v))),v.valLab.btn_type=5,this.triggerEvent("lx",JSON.parse(JSON.stringify(v)))}catch(e){console.log(e)}else this.triggerEvent("lx",v)}},defaultCardBtnClick:function(e){this.buttonClickLxReport("home"===e.detail?11:12)},buttonClickLxReport:function(e){var t=this.data.team||{},i={type:"click",bid:"b_waimai_x2oi48bt_mc",valLab:{activity_id:t.activityUuid,btn_type:e,task_id:t.id,progress_state:this.getProgressState()}};this.triggerEvent("lx",i)},startTeam:(0,o.default)((function(e){var t=(e||{}).target,i=(void 0===t?{}:t).dataset,a=(void 0===i?{}:i).btnType,r=this.data.team,s=r.isLeader,o=r.activityUuid;this.triggerEvent("message",{type:"startTeam",payload:{activityUuid:o,isRedirect:s}}),this.buttonClickLxReport(a)}),500),useLeaderCoupon:(0,o.default)((function(e){var t=(e||{}).target,i=(void 0===t?{}:t).dataset,a=(void 0===i?{}:i).btnType,s=this.data.team.leaderCoupon.scheme;(0,r.goByScheme)(s),this.buttonClickLxReport(a)}),500),useCoupon:(0,o.default)((function(e){var t=(e||{}).target,i=(void 0===t?{}:t).dataset,a=(void 0===i?{}:i).btnType,s=this.data.team,o=s.followerCoupons,n=s.scheme;o&&1===o.length?(0,r.goByScheme)(o[0].scheme):n?(0,r.goByScheme)(n):(0,r.goMarketHomePage)(),this.buttonClickLxReport(a)}),500),verifyActivity:function(){var e=this;return i(t().mark((function i(){var r,s,o,n,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r={},t.next=3,(0,a.Yoda)("verify-activity");case 3:(r=t.sent)&&(o=(s=r).responseCode,n=s.requestCode,d=s.riskResultCode,e.riskQuery={responseCode:o,requestCode:n,riskResultCode:d});case 5:case"end":return t.stop()}}),i)})))()},joinRisk:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.riskParam||{},i=t.requestCode,r=t.riskResultCode;if(i){var s={};if(i)try{s="string"==typeof i?JSON.parse(i):i}catch(e){console.log(e)}701===r&&(this.riskResultCode=r,s.riskResultCode=r,(0,a.Yoda)("risk",s)),704===r&&(s.redirect=!0,s.requestCode=s.request_code,s.riskResultCode=r,(0,a.Yoda)("antiSpider",s))}},join:function(e){var r=this;return i(t().mark((function i(){var s,o,c,u,p,l,h,v;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!r.joinTeaming){t.next=2;break}return t.abrupt("return");case 2:return s=(e||{}).target,o=(void 0===s?{}:s).dataset,c=(void 0===o?{}:o).btnType,t.prev=3,n.default.raptorSetMetric("SGTileCliJoinBtn",1),r.joinTeaming=!0,t.next=8,a.Jsguard.getFinger();case 8:if(t.t0=t.sent,t.t0){t.next=11;break}t.t0="";case 11:return u=t.t0,t.next=14,r.verifyActivityAsync;case 14:return p=r.data.team,t.next=17,d({teamId:p.id,activityUuid:p.activityUuid,fingerprint:u,riskParam:r.riskQuery});case 17:l=t.sent,n.default.raptorSetMetric("SGTileJoinSucceed",1),l.riskParam?(r.riskQuery=null,r.joinRisk(l)):r.triggerEvent("message",{type:"reloadPageAfterJoin"}),t.next=36;break;case 22:t.prev=22,t.t1=t.catch(3),h=t.t1.code,v=t.t1.msg,t.t2=h,t.next=9===t.t2?28:5===t.t2?30:12===t.t2?32:34;break;case 28:return r.triggerEvent("message",{type:"reloadPageAfterJoin"}),t.abrupt("break",36);case 30:return(0,a.Login)({afterLoginAction:"activity-page-refresh"}),t.abrupt("break",36);case 32:return r.toast({message:v}),t.abrupt("break",36);case 34:return r.toast({message:"活动太火爆了，请稍后再试"}),t.abrupt("break",36);case 36:return t.prev=36,r.joinTeaming=!1,t.finish(36);case 39:c?r.buttonClickLxReport(c):(r.closeHelpPop(),r.helpPopLxReport("b_waimai_3u0t5wto_mc","click"));case 40:case"end":return t.stop()}}),i,null,[[3,22,36,39]])})))()},shareAct:function(e){var t=(this.data||{}).team,i=void 0===t?{}:t,a=(e||{}).target,r=(void 0===a?{}:a).dataset,s=(void 0===r?{}:r).btnType;this.triggerEvent("message",{type:"subscribeAuth",payload:{teamId:i.id,activityUuid:i.activityUuid}}),this.buttonClickLxReport(s)},clickCloseHelpPop:function(){this.closeHelpPop(),this.helpPopLxReport("b_waimai_oesfhdkq_mc","click")},closeHelpPop:function(){this.setData({showPop:!1}),this.triggerEvent("message",{type:"setCustomStyle",payload:{moudleId:"sg_tile_act_help",customStyle:""}})},scrollToNearPoi:function(){this.triggerEvent("message",{type:"scrollToMoudleBySelector",payload:{selector:"#act_near_poi"}})},tileActivityContainerOnMessage:function(e){var t=e.type,i=e.detail;this.triggerEvent(t,i)},handleShowPop:function(){var e=this.properties,t=e.userGroup,i=e.team,a=!i.isLeader&&t&&"group_D1"===t.guest_instance_group&&!i.isMember&&!i.isJoined&&"doing"===i.status;a&&(this.setData({showPop:a}),this.triggerEvent("message",{type:"setCustomStyle",payload:{moudleId:"sg_tile_act_help",customStyle:"position:relative;z-index:9999999"}}),this.helpPopLxReport("b_waimai_3u0t5wto_mv","view"))},helpPopLxReport:function(e,t){var i=this.data.team||{},a={type:t,bid:e,valLab:{activity_id:i.activityUuid,task_id:i.id||-999,pop_type:"help"}};console.log(a),this.triggerEvent("lx",a)},nearPoiBtnView:function(){var e=this;try{this.showObservers=wx.createIntersectionObserver(this).relativeToViewport(),this.showObservers.observe(".no-list-spendable-title",(function(t){var i=t.intersectionRatio;(void 0===i?0:i)&&!e.hasShowNearPoiBtn&&(e.hasShowNearPoiBtn=!0,e.nearPoiBtnLxReport("view","b_waimai_iwpr14a0_mv"))}))}catch(e){console.error("监听附近门店模块曝光失败",e)}},clickAddress:function(){this.readMore(),this.nearPoiBtnLxReport("click","b_waimai_iwpr14a0_mc")},nearPoiBtnLxReport:function(e,t){var i=this.data.team||{},a=i.activityUuid,r=i.leaderCoupon,s=i.isMember,o=i.isJoined,n=i.status,d=(this.data||{}).reachDailyLimit?"tomorrow":"free";this.triggerEvent("lx",{type:e,bid:t,valLab:{progress_state:s||o||"doing"!==n?d:"help",list_goods_position:0,activity_id:a,coupon_id:r.couponId,activity_user_type:"guest",task_id:-999}})},readMore:function(){var e=this.data.team||{},t=e.activityUuid,i=e.leaderCoupon,a=e.isMember,r=e.isJoined,s=e.status,o=(this.data||{}).reachDailyLimit?"tomorrow":"free";this.triggerEvent("message",{type:"openNearPoiModal",payload:{activity_id:t,coupon_id:i.couponId,progress_state:a||r||"doing"!==s?o:"help",activity_user_type:"guest"}})}}});
},{isPage:false,isComponent:false,currentFile:'sub-tile/common/components/help-modal/common/behavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-tile/common/js/constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={ACTIVITY_TILE_MODULES:{ACTIVITYNAV:"sg_tile_act_nav",ACTIVITY_TEAM_BANNER:"sg_tile_act_team_banner",ACTIVITY_RECORD_FLOAT:"sg_tile_act_record_float",ACTIVITY_ROO_FLOAT:"sg_tile_act_roo_float",ACTIVITYTAB:"sg_tile_act_tab",ACTIVITYRULE:"sg_tile_act_rule",ACTIVITYHISTORY:"sg_tile_act_history",ACTIVITYLIST:"sg_tile_act_list",ACTIVITYHELP:"sg_tile_act_help",ACTIVITY_LOGIN_MODAL:"sg_tile_act_login_modal",ACTIVITY_RECEIVE_FREE_LIST:"sg_tile_act_receive_free_list",COUPON_OR_RED_PACKET_BANNER:"sg_tile_act_ticket_banner",COUPON_OR_RED_PACKET_LIST:"sg_tile_act_ticket_list",FREE_TICKET_BANNER:"sg_tile_free_ticket_banner",BIG_SALE_FLOAT:"sg_tile_act_big_sale_float"},PAGE_TYPE:"sg_activity_tile",EVENT:{GETFIRST_RECOMMENDLIST:"index:getFirst:recommendList",INDEX_LOADED:"tileActIndex:loaded"},actConstant:function(e){var a={};switch(e){case"friendAssistance":a={cid:"c_waimai_huhhxcm9",pageId:"42276684",actUrl:"sg-friend-assistance",actList:"",showShare:!0,headerImgHeight:358,defaultHeaderImgUrl:"https://img.meituan.net/sgbanner/a5b8f0898d6e47745841fbb640a43dbc167491.jpg",pageParams:{ruleKey:"teamlike"}};break;case"friendAssistanceList":a={pageId:"42276674",cid:"c_waimai_uvchcfsu",actUrl:"sg-wxapp-friend-assistance-list",actList:"",showShare:!0,headerImgHeight:470,defaultHeaderImgUrl:"https://p1.meituan.net/travelcube/5e7d10a0b01dfeac50ec981a914fb79d973618.gif",pageParams:{status:"DOING"}};break;case"friendNearPoi":a={cid:"c_waimai_dcogiu19",pageId:"42282530",actUrl:"sg-wxapp-friend-near-poi",actList:"",showShare:!1,headerImgHeight:0,defaultHeaderImgUrl:null,pageParams:{}};break;case"friendHistory":a={cid:"c_waimai_socd0110",pageId:"42276679",actUrl:"sg-wxapp-friend-history",actList:"",showShare:!1,headerImgHeight:0,defaultHeaderImgUrl:null,pageParams:{status:""}}}return a},LIST_PAGE_SIZE:15};
},{isPage:false,isComponent:false,currentFile:'sub-tile/common/js/constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-tile/common/js/get-nearby-poi-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=e(require("../../../new_components/poi-list/process-poi-data.js")),a=e(require("../../../utils/business/errorInfoReport.js")),n=require("../../../api/index.js").nearByPoiAct,u=function(){var e=r(t().mark((function e(r){var u,o,s,p,c,l,d,f,v,y,b,g;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=(u=r||{}).activityUuid,s=u.nextPage,p=u.pageSize,c=u.activityType,e.next=3,n({activityUuid:o,pageNum:s,pageSize:p});case 3:return l=e.sent,d=l.title,f=l.list,v=l.pagination,a.default.raptorSetMetric("SGNearByPoiActApiSuccess",1,{activityUuid:o,activityType:c}),y=[],f&&f.forEach((function(e){var t=e.poiBaseInfo;t.delivery_type=(t.deliver_info||{}).deliver_type,y.push(t)})),b=(0,i.default)(y),g=b.poiList,e.abrupt("return",{title:d,poiList:g,pagination:v});case 12:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}();exports.default=u;
},{isPage:false,isComponent:false,currentFile:'sub-tile/common/js/get-nearby-poi-list.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-tile/common/js/tile-activity-container.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../@babel/runtime/helpers/objectWithoutProperties"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/objectSpread2"),s=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/classCallCheck"),n=require("../../../@babel/runtime/helpers/createClass"),o=require("../../../@babel/runtime/helpers/possibleConstructorReturn"),c=require("../../../@babel/runtime/helpers/getPrototypeOf"),l=require("../../../@babel/runtime/helpers/inherits"),u=require("../../../adapter/index.js"),p=e(require("../../../api/current-limiting-utils.js")),d=e(require("../../../components/tile-src/common/base-container.js")),h=require("./constants.js"),g=require("../../../utils/param.js"),y=e(require("../../utils/subscribeMessage-activity.js")),v=require("../../utils/clean-object.js"),f=e(require("../../../utils/business/errorInfoReport.js")),_=require("../../../utils/nav.js"),m=e(require("./get-nearby-poi-list.js")),b=["apply_type","s_type","source_id","block_type","general_info","data","props_data","layout_info"];var $=u.wxAPI.navigateTo,k=u.wxAPI.redirectTo,T=require("../../../api/analytics.js").event,L=require("../../../api/index.js"),S=L.tileActInfo,P=L.startModule,x={$useSticky:!0,$field:"tileActivityContainer",$alias:h.ACTIVITY_TILE_MODULES,$processors:{},$state:{},$data:{showEmptyPage:!1,showLoginModule:!1,hasList:!1,listLayOut:"",listProps:{},nextPage:0,isNotEmpty:!1,canShowBackUp:!1,listParams:{},pageBg:{},couponOrMoneyType:"",listLoading:!0,invalidAct:!1,user_group:null}},I=["background","navigation","header","banner","tab","list","multi_list","footer","toolbar","float","alert"],D="sg_tile_act_near_poi",w="sg_tile_act_poi_list",E=function(e){function d(e){var t;return r(this,d),(t=function(e,t,a){return t=c(t),o(e,function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){return!1}}()?Reflect.construct(t,a||[],c(e).constructor):t.apply(e,a))}(this,d,[x,e]))._weakUpLimit=!1,t.lxObj={},t.nearPoiListReqFail=!1,t}var L,E,M,A,O,N;return l(d,e),n(d,[{key:"init",value:(N=s(a().mark((function e(t){var s,r,n,o,c,l,u,d,g,y,v,_,m,b=this;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=this.$page,r=s.activityType,n=s.activityUuid,o=s.channel_id,e.prev=1,c=this.getParams(),l=c.params,u=c.actUrl,this.$page.pageMetricsHandler&&this.$page.pageMetricsHandler.add({step:2}),e.next=6,S(i(i({},l),{},{tileUrl:u,channel_id:o,pageNum:0,pageSize:h.LIST_PAGE_SIZE}));case 6:return d=e.sent,this.$page.pageMetricsHandler&&this.$page.pageMetricsHandler.add({step:3}),f.default.raptorSetMetric("SGTileActInfoApiSuccess",1,i(i({},this.getRaptorParams()),{},{isOnLoad:this.$page.isOnLoad})),this.$page.canShowModule={},g=this.handleTileData(d,t),this.$page.setData({showNoLoc:!1}),this.$setData({showLoginModule:!1,invalidAct:!1}),e.abrupt("return",{moduleData:g,callback:function(){b.setDataCallBack(),b.$page.pageMetricsHandler&&b.$page.pageMetricsHandler.add({step:4}).end(),f.default.raptorSetMetric("SGtileActInfoRenderedSuccess",1,i(i({},b.getRaptorParams()),{},{isOnLoad:b.$page.isOnLoad})),b.$page.isOnLoad=1}});case 16:e.prev=16,e.t0=e.catch(1),this.$page.pageMetricsHandler&&this.$page.pageMetricsHandler.add({step:"err_end"}).end(),y=e.t0.code,v=e.t0.msg,_=e.t0.data,f.default.raptorSetMetric("SGTileActInfoApiFail",1,i({code:y,msg:v},this.getRaptorParams())),m=this.handleTileData(_,t),e.t1=Number(y),e.next=5===e.t1?25:9===e.t1?27:11===e.t1?29:12===e.t1?31:33;break;case 25:case 27:return this.$setData({invalidAct:!0}),e.abrupt("return",{moduleData:m,callback:function(){b.setDataCallBack()}});case 29:return this.$setData({showLoginModule:!0}),e.abrupt("return",{moduleData:m,callback:function(){b.$page.setTitle()}});case 31:return this.$page.setData({showNoLoc:!0}),e.abrupt("return",{moduleData:m,callback:function(){b.$page.setTitle()}});case 33:return this.$page.error({img:"no-net",textOK:"重新加载",message:(0,p.default)(e.t0.code,"您的手机网络好像不太流畅哦~"),ok:function(){b.$page.pageReload({isInit:!0})}}),f.default.catReport("tile-act-error",JSON.stringify({e:e.t0,activityType:r,activityUuid:n}),"warn"),e.abrupt("break",36);case 36:return this.$setData({$loading:!1,showEmptyPage:!0}),e.abrupt("return",null);case 38:case"end":return e.stop()}}),e,this,[[1,16]])}))),function(e){return N.apply(this,arguments)})},{key:"setDataCallBack",value:function(){try{this.$page.setTitle(),this.handleBackUp()}catch(e){console.log(e)}}},{key:"handleBackUp",value:function(){var e=this;try{var t=Object.keys(this.__modules__).filter((function(t){var a=e.__modules__[t]||{},i=a.block_type,s=void 0===i?"":i,r=a.id,n=void 0===r?"":r,o=e.$page.canShowModule[n];return"banner"===s&&!function(t){var a=(e.$page.$tileActivityContainer.$data.$modulesData[t]||{}).data,i=void 0===a?{}:a;if("[]"===JSON.stringify(i)||"{}"===JSON.stringify(i)||null===i)return!0;if(i.hasOwnProperty("list")){var s=i.list,r=void 0===s?[]:s;if("[]"===JSON.stringify(r)||"{}"===JSON.stringify(r)||null===r)return!0}return!1}(n)&&!o})),a=this.$data,i=a.hasList,s=a.isNotEmpty;0===t.length&&!s||i&&!s&&0===t.length?this.$setData({canShowBackUp:!0}):this.$setData({canShowBackUp:!1})}catch(e){console.log(e)}}},{key:"getParams",value:function(){var e=this.$page.tileActConstant||{},t=e.actUrl,a=e.pageParams,s=this.$page,r=s.teamId,n=s.activityUuid,o=s.clickFrom,c=s.source;return{params:i(i({},a),{},{teamId:r,activityUuid:n,clickFrom:o,source:c}),actUrl:t}}},{key:"getRaptorParams",value:function(){var e=this.$page;return{activityType:e.activityType,activityUuid:e.activityUuid,channel_id:e.channel_id||-999,cancle_from:e.from||-999}}},{key:"handleEmplist",value:function(e){this.$setData({isNotEmpty:!!e}),this.handleBackUp()}},{key:"redirectListPageToInstancePage",value:function(e){var t=function(e){if(!e)return!0;var t=e.data,a=void 0===t?{}:t;if(null===a||"{}"===JSON.stringify(a)||"[]"===JSON.stringify(a))return!0;if(a.hasOwnProperty("list")){var i=a.list,s=void 0===i?[]:i;if(null===s||"{}"===JSON.stringify(s)||"[]"===JSON.stringify(s))return!0}return!1},a=function(e){if(!e)return!1;var t=e.data,a=void 0===t?{}:t;if(a.hasOwnProperty("list")){var i=a.list;if(1===((void 0===i?[]:i)||[]).length)return!0}return!1};try{var i=null,s=null,r=!1;if((e||[]).length<1)return!1;if(e.forEach((function(e){e.s_type===h.ACTIVITY_TILE_MODULES.ACTIVITY_TEAM_BANNER||e.s_type===h.ACTIVITY_TILE_MODULES.COUPON_OR_RED_PACKET_BANNER?i=e:e.s_type===h.ACTIVITY_TILE_MODULES.ACTIVITY_RECEIVE_FREE_LIST||e.s_type===h.ACTIVITY_TILE_MODULES.COUPON_OR_RED_PACKET_LIST?s=e:e.s_type===h.ACTIVITY_TILE_MODULES.FREE_TICKET_BANNER&&(r=!0)})),!s||r)return!1;if(t(i)&&a(s)){var n=s.data.list[0],o=n.id,c=n.activityUuid,l=this.$page,u=l.source,p=l.channel_id,d=l.g_source,y=this.$page.tileActConstant.pageId;return k({url:"/sub-tile/tile-activity/index?".concat((0,g.setQueryStringNew)({teamId:o,activityUuid:c,activityType:"friendAssistance",clickFrom:"list",channel_id:p,g_source:d,source:u,refer_page_id:y}))}),!0}if(t(s)&&a(i)){var v=i.data.list[0],f=v.id,_=v.activityUuid,m=this.$page,b=m.source,$=m.channel_id,T=m.g_source,L=this.$page.tileActConstant.pageId;return k({url:"/sub-tile/tile-activity/index?".concat((0,g.setQueryStringNew)({teamId:f,activityUuid:_,activityType:"friendAssistance",channel_id:$,g_source:T,source:b,refer_page_id:L}))}),!0}return!1}catch(e){return console.error(e),!1}}},{key:"handleListLoadingData",value:function(e){var t=e.data,a=void 0===t?{}:t,s=e.module_id,r=e.props_data,n=e.isInit;try{var o=i({},a),c=o||{},l=c.pagination,u=c.type,p=(o||{}).list,d=void 0===p?[]:p,h=(l||{}).nextPage,g="sg_tile_act_friend_mix_list"===s&&o.stype?o.stype:s;if(null===d&&(d=[]),this.$page.setData({listType:g}),g===D||g===w){var y=!0;this.nearPoiListReqFail&&(this.$page.data.recomendProducts||0===this.$page.data.recomendProducts.length)&&(y=!1),this.$setData({hasList:y,listProps:i({},r),couponOrMoneyType:u})}else this.$page.data.recomendProducts&&this.$page.data.recomendProducts.length>0&&(this.$setData({nextPage:0}),this.$page.setData({recomendProducts:[]})),this.$page.handleTileList(d,n),this.$setData({hasList:!0,isNotEmpty:d&&d.length>0,listProps:i({},r),nextPage:h,couponOrMoneyType:u})}catch(e){this.$setData({hasList:!1,nextPage:!1,isNotEmpty:!1})}}},{key:"handlePageBg",value:function(e){var t=e.props_data,a=e.data,s={};t&&t.extra&&(s=(0,v.clean)(t.extra,[null,void 0,""])),a&&(s=i(i({},s),(0,v.clean)(a,[null,void 0,""])));var r=s,n=r.newStartColor,o=void 0===n?"":n,c=r.startColor,l=void 0===c?"":c,u=r.endColor,p=void 0===u?"":u,d=r.newEndColor,h=void 0===d?"":d,g=r.shareImg,y=r.shareText;this.$page.shareMsg=i(i({},this.$page.shareMsg),{},{shareImg:g,shareText:y});var f=(this.$page.tileActConstant||{}).headerImgHeight;this.$setData({pageBg:s,backgroundStyle:"background:linear-gradient(".concat(o||l,", ").concat(h||p,") no-repeat 0 ").concat(f,"rpx;background-size: 100% 620rpx;")})}},{key:"handleUserGroup",value:function(e){var t=(e||{}).data;t&&t.user_group&&"{}"!==JSON.stringify(t.user_group)&&this.$setData({user_group:t.user_group})}},{key:"handleTileData",value:function(e,a){var s=this,r=e.blocks,n=void 0===r?{}:r,o=e.api_response_extra_info,c=void 0===o?{}:o,l=e.page_config,u=void 0===l?{}:l,p=e.ext,d=[],h=!1;if(this.$state.stid=c.api_stids||"",I.forEach((function(e){if(n[e]&&0!==Object.keys(n[e]).length)if(Array.isArray(n[e])&&n[e].length>0)n[e].forEach((function(t){t.block_type=e,d.push(t)}));else{var t=i({},n[e]);t.block_type=e,d.push(t)}})),this.$page.data.hasLogin&&"friendAssistanceList"===this.$page.activityType&&this.redirectListPageToInstancePage(d))return{};var g=d.map((function(e){var r=e.apply_type,n=e.s_type,o=e.source_id,c=e.block_type,l=e.general_info,u=void 0===l?{}:l,p=e.data,d=void 0===p?{}:p,g=e.props_data,y=e.layout_info,v=t(e,b);if(d.data=i({},d),d.props_data=i({},g),3===r){var f=d.json_data,_=void 0===f?{}:f;_.needRender="{}"!==JSON.stringify(_)}var m=i({render_type:3===Number(r)?"mach":"mp",module_id:n,template_id:o||d.template_id,layout_type:u.is_sticky?"sticky":"normal",view_type:"background"!==c?"block":"background",block_type:c,data:d,layout_info:y,props_data:g},v);return"list"!==c&&"multi_list"!==c||(h=!0,s.handleListLoadingData({data:d,module_id:n,layout_info:y,props_data:g,isTabChange:!1,isInit:a})),m})).filter((function(e){return"list"!==e.block_type&&"multi_list"!==e.block_type}));h||(this.$page.handleTileList([],!0),this.$page.handleNearPoi({poiList:[],isFirst:!0}));try{this.handleUserGroup(u),this.handlePageBg(u),this.handleGlobalLx(p,u)}catch(e){console.log(e)}return{module_list:g,view_type:"page"}}},{key:"handleGlobalLx",value:function(e,t){var a=(e||{}).global_ext,i=t.data||{},s=i.abtest,r=i.strategyId,n=a||{},o=n.activity_code,c=n.activity_user_type,l=n.task_id;this.lxObj={activity_user_type:c||"owner",activity_code:o,abtest:s||-999,strategyId:r||-999,task_id:l||-999}}},{key:"onlyLoadList",value:(O=s(a().mark((function e(t){var s,r,n,o,c,l,u,p,d,g,y,v,_,m,b,$,k,T,L,P,x=this;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=(s=t||{}).tabParams,n=s.isTabchange,e.prev=1,this.$page._showModalLoading(),this.$setData({$isTabChange:n,$listLoading:!0}),o=this.$page.data.listType,c=this.$data.nextPage,l=this.getParams(),u=l.params,p=l.actUrl,e.next=9,S(i(i({},u),{},{unique_s_type:o,pageNum:n?0:c,pageSize:h.LIST_PAGE_SIZE,tileUrl:p},r));case 9:d=e.sent,f.default.raptorSetMetric("SGTileActInfoListApiSuccess",1,i({},this.getRaptorParams())),g=d.blocks,y=g.list,v=(void 0===y?{}:y).data,_=void 0===v?{}:v,m=g.multi_list,b=(m||[]).length>0&&m[0].data||{},$=i(i({},_),b),k=$.pagination,T=$.type,L=(k||{}).nextPage,(P=(P=($||{}).list)||[])||(P=[]),o!==D&&o!==w&&this.$page.handleTileList(P,n),this.$setData({couponOrMoneyType:T,nextPage:L},(function(){f.default.raptorSetMetric("SGtileActInfoListRenderedSuccess",1,i({},x.getRaptorParams()))})),e.next=30;break;case 23:if(e.prev=23,e.t0=e.catch(1),!n){e.next=29;break}throw this.handleEmplist(0),this.$setData({nextPage:!1}),new Error(e.t0);case 29:this.$page.toast({message:"网络异常，请重试!"});case 30:return e.prev=30,this.$setData({$listLoading:!1,$isTabChange:!1}),this.$page._hideModalLoading(),e.finish(30);case 34:case"end":return e.stop()}}),e,this,[[1,23,30,34]])}))),function(e){return O.apply(this,arguments)})},{key:"isEmptyListData",value:function(){try{var e=this.$page.$recommendList.listData;e&&e[0]&&e[0].length?this.$setData({isNotEmpty:!0}):this.$setData({isNotEmpty:!1}),this.handleBackUp()}catch(e){console.log(e)}}},{key:"reload",value:(A=s(a().mark((function e(t){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.$reload(t);case 2:this.$setData({$loading:!1});case 3:case"end":return e.stop()}}),e,this)}))),function(e){return A.apply(this,arguments)})},{key:"loaded",value:function(){u.eventBus.fire(h.EVENT.INDEX_LOADED)}},{key:"updateShare",value:function(e){this.$page.shareMsg=i(i({},this.$page.shareMsg),e)}},{key:"mmpShare",value:function(e){var t=e.shareOptions,a=this.$page.shareMsg,i=a.shareText,s=a.shareImg,r=a.routeOptions,n=void 0===r?{}:r,o=this.$page.channel_id,c=t||n;c.source="weixin_card",c.channel_id=o,c.g_source="sg_410",mmp.mtShare({type:1,appId:"gh_3d18695c9521",imageUrl:c.shareImg||s||"https://p0.meituan.net/travelcube/63c0a0993f3eece6c5856d7816816d06404661.png",title:c.shareText||i||"【美团外卖】邀好友助力领大额红包",path:"/sub-tile/tile-activity/index?".concat((0,g.setQueryStringNew)(c)),success:function(e){console.log("mtShare success",JSON.stringify(e))},fail:function(e){console.log("mtShare fail",JSON.stringify(e))}})}},{key:"startTeam",value:(M=s(a().mark((function e(t){var i,s,r,n,o,c,l,p;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,!this.startTeaming){e.next=3;break}return e.abrupt("return");case 3:return f.default.raptorSetMetric("SGTileActCLickShareButton",1),i=this.$page.channel_id,this.startTeaming=!0,wx.showLoading({title:"加载中..."}),s=t.activityUuid,r=t.isRedirect,t.shareImg,t.shareText,e.next=10,u.Jsguard.getFinger();case 10:if(e.t0=e.sent,e.t0){e.next=13;break}e.t0="";case 13:return n=e.t0,e.next=16,P({activityUuid:s,fingerprint:n,channel_id:i});case 16:o=e.sent,c=o.teamId,wx.hideLoading(),this.jumpPage({routeOptions:{activityUuid:s,teamId:c,activityType:"friendAssistance",from:"shareSuccess"},type:r?"redirectTo":"navigateTo"}),f.default.raptorSetMetric("SGCampaignLaunchSuccess",1),e.next=36;break;case 23:e.prev=23,e.t1=e.catch(0),wx.hideLoading(),l=e.t1.code,p=e.t1.msg,e.t2=l,e.next=12===e.t2||13===e.t2||9===e.t2?30:5===e.t2?32:34;break;case 30:return this.$page.toast({message:p}),e.abrupt("break",36);case 32:return(0,u.Login)({afterLoginAction:"activity-page-refresh"}),e.abrupt("break",36);case 34:return this.$page.toast({message:"系统异常"}),e.abrupt("break",36);case 36:return e.prev=36,wx.hideLoading(),this.startTeaming=!1,e.finish(36);case 40:case"end":return e.stop()}}),e,this,[[0,23,36,40]])}))),function(e){return M.apply(this,arguments)})},{key:"handleAfterJoin",value:function(){this.$page.showDialog()}},{key:"onMessage",value:function(e){var t=e.type,a=e.payload;switch(t){case"tabChange":this.$page.setData({tileList:[]}),this.$setData({nextPage:0,canShowBackUp:!1,isNotEmpty:!1}),this.$page.tileActConstant.pageParams.status=a.status,this.onlyLoadList({tabParams:{status:a.status},isTabchange:!0});break;case"shareMessage":this.updateShare(a);break;case"loadMore":this.onlyLoadList({isTabchange:!1});break;case"startTeam":this.startTeam(a);break;case"subscribeAuth":this.subscribeMessage(a);break;case"joinStatus":this.handleAfterJoin();break;case"showBackUp":this.handleModuleChange(a);break;case"jumpPage":this.jumpPage(a);break;case"loginToast":this.loginToast(a);break;case"reloadPageAfterJoin":this.$page.tileActConstant.pageParams.noLeave=!0,this.$page.pageReload({isInit:!0});break;case"openNearPoiModal":this.$page.openNearPoiModal(a);break;case"scrollToMoudleBySelector":this.$page.scrollToMoudleBySelector(a);break;case"setCustomStyle":this.setCustomStyle(a);break;case"goLogin":(0,u.Login)({afterLoginAction:"activity-page-refresh"});break;case"setPageData":this.setPageData(a)}}},{key:"setPageData",value:function(e){this.$page.setData(e)}},{key:"setCustomStyle",value:function(e){var t=e||{},a=t.moudleId,s=t.customStyle,r=this.$data.$modules;if(r&&r.module_list.length){var n=[];r.module_list.forEach((function(e){var t=i({},e);e.id===a&&(t.customStyle=s),n.push(t)})),this.$setData({$modules:i(i({},r),{},{module_list:n})})}}},{key:"loginToast",value:function(e){var t=(e||{}).loginToast;this.$page.loginToast=t}},{key:"jumpPage",value:function(e){var t=e||{},a=t.routeOptions,i=void 0===a?{}:a,s=t.type,r=void 0===s?"navigateTo":s,n=t.url,o=void 0===n?"/sub-tile/tile-activity/index":n,c=this.$page.tileActConstant.pageId,l=this.$page,u=l.source,p=l.activityUuid,d=l.channel_id,h=l.g_source;i&&(i.refer_page_id=c),i.activityUuid||(i.activityUuid=p),i.source=u,i.channel_id=d,i.g_source=h,"navigateTo"===r?$({url:"".concat(o,"?").concat((0,g.setQueryStringNew)(i))}):k({url:"".concat(o,"?").concat((0,g.setQueryStringNew)(i))})}},{key:"handleModuleChange",value:function(e){var t=e.stype,a=void 0===t?"":t,i=e.changeState,s=void 0!==i&&i;a&&(this.$page.canShowModule[a]=s,this.handleBackUp())}},{key:"getLxParam",value:function(){var e=this.$page||{},t=e.locStatus,a=e.source,i=e.activityUuid,s=e.refer_page_id,r=e.channel_id,n=this.$page.data.hasLogin;return{source_from:a||-999,login_success:Number(n),location_access:Number(t),channel_id:r||-999,activity_id:i||-999,refer_page_id:s||-999}}},{key:"onLXEvent",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=this.getLxParam(),a=e.type,s=e.bid,r=e.custom,n=void 0===r?{}:r,o=e.valLab,c=void 0===o?{}:o;T({event_type:a,val_bid:s,val_lab:i(i(i(i({},t),n),this.lxObj),c)})}},{key:"subscribeMessage",value:(E=s(a().mark((function e(t){var i,s,r;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,s=(i=t||{}).teamId,r=i.activityUuid,e.next=4,(0,y.default)("teamLike",{activityUuid:r,teamId:s});case 4:e.next=9;break;case 6:e.prev=6,e.t0=e.catch(0),console.log(e.t0);case 9:case"end":return e.stop()}}),e,null,[[0,6]])}))),function(e){return E.apply(this,arguments)})},{key:"onBannerLx",value:function(e){if("friendAssistance"===this.$page.activityType&&e){var t=(this.$getModuleData("sg_tile_act_help")||{}).promotionUrl;this.onLXEvent({type:e,bid:"click"===e?"b_waimai_jo1vs08v_mc":"b_waimai_jo1vs08v_mv",custom:{click_type:t?1:0}}),"click"===e&&t&&(0,_.goByScheme)(t)}}},{key:"loadNearPoiList",value:(L=s(a().mark((function e(t){var i,s,r,n,o,c,l;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,t||(this.$page._showModalLoading(),this.$setData({$listLoading:!0})),this.nearPoiListReqFail=!1,i=this.$data||{},s=i.nextPage,e.next=6,(0,m.default)({activityUuid:this.$page.activityUuid,activityType:this.$page.activityType,nextPage:t?0:s,pageSize:5});case 6:if(r=e.sent,n=r.title,o=r.poiList,c=r.pagination,l=(c||{}).nextPage,!this.$data.listType||this.$data.listType===D||this.$data.listType===w){e.next=13;break}return e.abrupt("return");case 13:this.$page.handleNearPoi({title:n,poiList:o,isFirst:t}),this.$setData({nextPage:l}),e.next=23;break;case 17:if(e.prev=17,e.t0=e.catch(0),t&&(this.nearPoiListReqFail=!0),!this.$data.listType||this.$data.listType===D||this.$data.listType===w){e.next=22;break}return e.abrupt("return");case 22:t?(this.$page.handleNearPoi({poiList:[],isFirst:!0}),this.$setData({hasList:!1})):this.$page.toast({message:"网络异常，请重试!"});case 23:return e.prev=23,t||(this.$setData({$listLoading:!1}),this.$page._hideModalLoading()),e.finish(23);case 26:case"end":return e.stop()}}),e,this,[[0,17,23,26]])}))),function(e){return L.apply(this,arguments)})}]),d}(d.default);exports.default=E;
},{isPage:false,isComponent:false,currentFile:'sub-tile/common/js/tile-activity-container.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-tile/utils/clean-object.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e=function(e,r){return r.reduce((function(r,n){return n in e&&(r[n]=e[n]),r}),{})};module.exports={pick:e,clean:function(r,n){var u=Object.keys(r).filter((function(e){return!n.includes(r[e])}));return e(r,u)}};
},{isPage:false,isComponent:false,currentFile:'sub-tile/utils/clean-object.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-tile/utils/subscribeMessage-activity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../adapter/index.js"),n=["KL5DyTyNH8YVHdP8J8PI0u0WNU34gkWQp2xGVnkDhCo","IVYbjLrfUWggcLowApmqzJlHf8IdNYS5NTnGqSsHj4Q","bTfh_FOVNRfZ6IK0HTpYvC3GcunjCsWdHf3sgxPU00o"],a=require("../../api/index.js").cashSubNotice,s=require("../../api/wx.js").requestSubscribeMessage;exports.default=function(c,u){return new Promise(function(){var i=r(e().mark((function r(i,o){var p,b,f,d,x,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,p=u.activityUuid,b=u.teamId,f=n,d=t.Storage.getStorageSync("".concat(c,"_").concat(b))||0,!b){e.next=8;break}if(!(d>1)){e.next=7;break}return e.abrupt("return");case 7:t.Storage.setStorageSync("".concat(c,"_").concat(b),d+1);case 8:if(wx.requestSubscribeMessage){e.next=10;break}throw new Error("不支持订阅消息");case 10:return e.next=12,s({tmplIds:f,_bizType:"",_scenesType:""});case 12:if("requestSubscribeMessage:ok"===(x=e.sent).errMsg){e.next=15;break}throw new Error("订阅消息异常");case 15:return g=f.filter((function(e){return x&&"accept"===x[e]})),e.next=18,a({teamId:b,activityUuid:p,tids:g,scene:c});case 18:i(),e.next=24;break;case 21:e.prev=21,e.t0=e.catch(0),o(e.t0);case 24:case"end":return e.stop()}}),r,null,[[0,21]])})));return function(e,r){return i.apply(this,arguments)}}())};
},{isPage:false,isComponent:false,currentFile:'sub-tile/utils/subscribeMessage-activity.js'});$gwx15_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_0 || [];
function gz$gwx15_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content'])
Z([[7],[3,'hasMark']])
Z([3,'avatar-panel'])
Z([[6],[[7],[3,'coupon']],[3,'members']])
Z([3,'item'])
Z([[6],[[7],[3,'item']],[3,'avatar']])
Z([[2,'-'],[[6],[[7],[3,'coupon']],[3,'memberLimit']],[[6],[[6],[[7],[3,'coupon']],[3,'members']],[3,'length']]])
Z(z[4])
Z([[2,'=='],[[6],[[7],[3,'coupon']],[3,'status']],[1,'doing']])
Z([3,'right'])
Z([[7],[3,'hasCountdown']])
Z([[6],[[7],[3,'coupon']],[3,'expireTime']])
Z([[7],[3,'hasWaterMark']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_0=true;
var x=['./sub-tile/common/components/activity-record-coupon-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_0_1()
var x5=_n('view')
_rz(z,x5,'class',0,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,1,e,s,gg)){o6.wxVkey=1
}
var f7=_n('view')
_rz(z,f7,'class',2,e,s,gg)
var c8=_v()
_(f7,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_n('avatar')
_rz(z,aDB,'src',5,cAB,o0,gg)
_(oBB,aDB)
return oBB
}
c8.wxXCkey=4
_2z(z,3,h9,e,s,gg,c8,'item','index','item')
var tEB=_v()
_(f7,tEB)
var eFB=function(oHB,bGB,xIB,gg){
var fKB=_v()
_(xIB,fKB)
if(_oz(z,8,oHB,bGB,gg)){fKB.wxVkey=1
}
fKB.wxXCkey=1
return xIB
}
tEB.wxXCkey=2
_2z(z,6,eFB,e,s,gg,tEB,'item','index','item')
_(x5,f7)
var cLB=_n('view')
_rz(z,cLB,'class',9,e,s,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,10,e,s,gg)){hMB.wxVkey=1
var cOB=_n('countdown')
_rz(z,cOB,'expireTime',11,e,s,gg)
_(hMB,cOB)
}
var oNB=_v()
_(cLB,oNB)
if(_oz(z,12,e,s,gg)){oNB.wxVkey=1
}
hMB.wxXCkey=1
hMB.wxXCkey=3
oNB.wxXCkey=1
_(x5,cLB)
o6.wxXCkey=1
_(r,x5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/activity-record-coupon-card/index.wxml'] = [$gwx15_XC_0, './sub-tile/common/components/activity-record-coupon-card/index.wxml'];else __wxAppCode__['sub-tile/common/components/activity-record-coupon-card/index.wxml'] = $gwx15_XC_0( './sub-tile/common/components/activity-record-coupon-card/index.wxml' );
	;__wxRoute = "sub-tile/common/components/activity-record-coupon-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/activity-record-coupon-card/index.js";define("sub-tile/common/components/activity-record-coupon-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,s=require("../../../../@babel/runtime/helpers/objectSpread2"),t=e(require("./config.js")),i=require("../../../../utils/nav.js");require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{status:{type:String},coupon:{type:Object}},data:{shareOptions:null},observers:{status:function(e){this.setData(s({},t.default[this.stateMap.has(e)?e:"miss"]))},coupon:function(e){e&&(this.bindShowLog(),this.setData({shareOptions:{teamId:e.id,activityUuid:e.activityUuid,activityType:"friendAssistance",shareImg:e.share&&e.share.shareImg,shareText:e.share&&e.share.shareText}}))}},created:function(){this.stateMap=new Map([["doing","Ongoing"],["success_online","success_1"],["success_used","success_2"],["success_offline","success_2"],["success_expired","success_2"],["success_frozen","success_2"],["fail","fail"]])},methods:{onClick:function(e){var t=this.properties.coupon||{},r=t.status,o=t.couponStatus,c=t.scheme,a=t.nearByPoiScheme,n=t.id,u=t.activityUuid,h=e.currentTarget.dataset.btnType,p=void 0===h?"":h;if("doing"===r)return this.triggerEvent("message",{type:"subscribeAuth",payload:{teamId:n,activityUuid:u}}),void this.triggerEvent("lx",{type:"click",bid:"b_waimai_f082kfog_mc",custom:s({btn_type:p},this.getLxCommonLab())});"success"===r&&"online"===o&&(this.triggerEvent("lx",{type:"click",bid:"b_waimai_f082kfog_mc",custom:s({btn_type:"use"},this.getLxCommonLab())}),a?(0,i.goByScheme)(a):(0,i.goByScheme)(c))},mv:function(){this.triggerEvent("lx",{type:"view",bid:"b_waimai_f082kfog_mv",custom:this.getLxCommonLab()})},getLxCommonLab:function(){var e=this.properties.coupon||{},s=e.channelURLKey,t=e.activityUuid;return{task_id:e.id||-999,activity_id:t||"",coupon_id:s||"",progress_state:this.stateMap.get(this.properties.status)}},bindShowLog:function(){var e=this;this.showObservers&&this.showObservers.disconnect(),this.showObservers=[];try{this.showObservers=this.createIntersectionObserver(),this.showObservers.relativeTo(".page-container").relativeToViewport().observe(".record-coupon-card",(function(){e.mv(),e.showObservers.disconnect()}))}catch(e){console.error("监听模块曝光失败",e)}}}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/activity-record-coupon-card/index.js'});require("sub-tile/common/components/activity-record-coupon-card/index.js");$gwx15_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_1 || [];
function gz$gwx15_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'tileData']],[3,'cnt']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_1=true;
var x=['./sub-tile/common/components/activity-record-float/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_1_1()
var lQB=_v()
_(r,lQB)
if(_oz(z,0,e,s,gg)){lQB.wxVkey=1
}
lQB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/activity-record-float/index.wxml'] = [$gwx15_XC_1, './sub-tile/common/components/activity-record-float/index.wxml'];else __wxAppCode__['sub-tile/common/components/activity-record-float/index.wxml'] = $gwx15_XC_1( './sub-tile/common/components/activity-record-float/index.wxml' );
	;__wxRoute = "sub-tile/common/components/activity-record-float/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/activity-record-float/index.js";define("sub-tile/common/components/activity-record-float/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../utils/business/errorInfoReport.js")),i=e(require("../../../../utils/throttle.js"));require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{tileProps:{type:Object},tileData:{type:Object}},attached:function(){this.triggerEvent("lx",{type:"view",bid:"b_waimai_pwlimz9k_mv"})},methods:{onClick:(0,i.default)((function(){t.default.raptorSetMetric("SGTileClickHistory",1),this.triggerEvent("message",{type:"jumpPage",payload:{routeOptions:{activityType:"friendHistory"}}}),t.default.raptorSetMetric("SGTileActNavToHistory",1),this.triggerEvent("lx",{type:"click",bid:"b_waimai_pwlimz9k_mc"})}),500)}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/activity-record-float/index.js'});require("sub-tile/common/components/activity-record-float/index.js");$gwx15_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_2 || [];
function gz$gwx15_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_2=true;
var x=['./sub-tile/common/components/avatar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/avatar/index.wxml'] = [$gwx15_XC_2, './sub-tile/common/components/avatar/index.wxml'];else __wxAppCode__['sub-tile/common/components/avatar/index.wxml'] = $gwx15_XC_2( './sub-tile/common/components/avatar/index.wxml' );
	;__wxRoute = "sub-tile/common/components/avatar/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/avatar/index.js";define("sub-tile/common/components/avatar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{src:{type:String},width:{type:Number,value:40},height:{type:Number,value:40},marginRight:{type:Number,value:4}},attached:function(){this.setData({src:this.properties.src||"https://p1.meituan.net/waimaiwxapp/ec50c8e27db8568bd08005e336f67f621548.png"})},data:{errorImgSrc:null},methods:{onImgError:function(){this.setData({errorImgSrc:"https://p1.meituan.net/waimaiwxapp/ec50c8e27db8568bd08005e336f67f621548.png"})}}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/avatar/index.js'});require("sub-tile/common/components/avatar/index.js");$gwx15_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_3 || [];
function gz$gwx15_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'hide']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_3=true;
var x=['./sub-tile/common/components/big-sale-float/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_3_1()
var eTB=_v()
_(r,eTB)
if(_oz(z,0,e,s,gg)){eTB.wxVkey=1
}
eTB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/big-sale-float/index.wxml'] = [$gwx15_XC_3, './sub-tile/common/components/big-sale-float/index.wxml'];else __wxAppCode__['sub-tile/common/components/big-sale-float/index.wxml'] = $gwx15_XC_3( './sub-tile/common/components/big-sale-float/index.wxml' );
	;__wxRoute = "sub-tile/common/components/big-sale-float/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/big-sale-float/index.js";define("sub-tile/common/components/big-sale-float/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../utils/business/errorInfoReport.js")),i=e(require("../../../../utils/throttle.js")),r=require("../../../../adapter/index.js").wxAPI.navigateTo;require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{tileProps:{type:Object},tileData:{type:Object},hide:{type:Boolean,value:!1,observer:function(e,t){!1===e&&t&&this.triggerEvent("lx",{type:"view",bid:"b_waimai_94jghtc3_mv"})}}},attached:function(){var e=this.properties.tileData.countdownEndTime;this.triggerEvent("message",{type:"setPageData",payload:{bigSaleCountdownEndTime:e}})},methods:{onClick:(0,i.default)((function(){t.default.raptorSetMetric("SGTileClickBigSaleFloat",1);var e=this.properties.tileData.floatingWindowScheme;e&&r({url:e}),t.default.raptorSetMetric("SGTileActNavToBigSaleFloat",1),this.triggerEvent("lx",{type:"click",bid:"b_waimai_94jghtc3_mc"})}),500)}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/big-sale-float/index.js'});require("sub-tile/common/components/big-sale-float/index.js");$gwx15_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_4 || [];
function gz$gwx15_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'common-dialog-wrap'])
Z([[7],[3,'showClose']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_4=true;
var x=['./sub-tile/common/components/common-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_4_1()
var oVB=_v()
_(r,oVB)
if(_oz(z,0,e,s,gg)){oVB.wxVkey=1
var xWB=_n('view')
_rz(z,xWB,'class',1,e,s,gg)
var fYB=_n('slot')
_(xWB,fYB)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,2,e,s,gg)){oXB.wxVkey=1
}
oXB.wxXCkey=1
_(oVB,xWB)
}
oVB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/common-dialog/index.wxml'] = [$gwx15_XC_4, './sub-tile/common/components/common-dialog/index.wxml'];else __wxAppCode__['sub-tile/common/components/common-dialog/index.wxml'] = $gwx15_XC_4( './sub-tile/common/components/common-dialog/index.wxml' );
	;__wxRoute = "sub-tile/common/components/common-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/common-dialog/index.js";define("sub-tile/common/components/common-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e={properties:{show:{type:Boolean,value:!1},readyEvent:{type:Boolean,value:!1},showClose:{type:Boolean,value:!0}},data:{},attached:function(){this.data.readyEvent&&this.triggerEvent("readyEvent")},methods:{closeDialog:function(){this.triggerEvent("closeDialog")}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component(e);
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/common-dialog/index.js'});require("sub-tile/common/components/common-dialog/index.js");$gwx15_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_5 || [];
function gz$gwx15_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_5=true;
var x=['./sub-tile/common/components/config-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_5_1()
var h1B=_n('slot')
_(r,h1B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/config-list/index.wxml'] = [$gwx15_XC_5, './sub-tile/common/components/config-list/index.wxml'];else __wxAppCode__['sub-tile/common/components/config-list/index.wxml'] = $gwx15_XC_5( './sub-tile/common/components/config-list/index.wxml' );
	;__wxRoute = "sub-tile/common/components/config-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/config-list/index.js";define("sub-tile/common/components/config-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{listProps:{type:Object},isNotEmpty:{type:Boolean},couponOrMoneyType:{type:String},activityType:{type:String},teamBannerList:{type:Array}},data:{relativeTop:"0rpx"}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/config-list/index.js'});require("sub-tile/common/components/config-list/index.js");$gwx15_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_6 || [];
function gz$gwx15_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_6=true;
var x=['./sub-tile/common/components/config-tabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/config-tabs/index.wxml'] = [$gwx15_XC_6, './sub-tile/common/components/config-tabs/index.wxml'];else __wxAppCode__['sub-tile/common/components/config-tabs/index.wxml'] = $gwx15_XC_6( './sub-tile/common/components/config-tabs/index.wxml' );
	;__wxRoute = "sub-tile/common/components/config-tabs/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/config-tabs/index.js";define("sub-tile/common/components/config-tabs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{tileProps:{type:Object,value:{}},tileData:{type:Object,value:{}}},data:{activeTab:0},observers:{tileData:function(e){var t=(e||{}).tab;if(0!==(t||[]).length){var a=t.findIndex((function(e){return e.active}));this.setData({activeTab:a>=0?a:0})}}},methods:{onTabClick:function(e){var t=e.currentTarget.dataset,a=t.index,i=t.name;this.setData({activeTab:a}),this.triggerEvent("message",{type:"tabChange",payload:{index:a,status:i}})}}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/config-tabs/index.js'});require("sub-tile/common/components/config-tabs/index.js");$gwx15_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_7 || [];
function gz$gwx15_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'default']],[[7],[3,'countdownText']]])
Z([3,'countdown-panel'])
Z([a,[3,'color: '],[[7],[3,'color']],[3,'; font-size: '],[[7],[3,'fontSize']],[3,'rpx;']])
Z([[2,'&&'],[[7],[3,'startText']],[[7],[3,'showCustomText']]])
Z([[2,'&&'],[[7],[3,'endText']],[[7],[3,'showCustomText']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'has-bg']],[[7],[3,'countdownText']]])
Z(z[1])
Z([a,z[2][1],[[7],[3,'bgColor']],z[2][3],z[2][4],z[2][5]])
Z(z[3])
Z([[7],[3,'showCustomText']])
Z([[9],[[9],[[9],[[9],[[8],'bgColor',[[7],[3,'bgColor']]],[[8],'color',[[7],[3,'color']]]],[[8],'bgWidth',[[7],[3,'bgWidth']]]],[[8],'bgHeight',[[7],[3,'bgHeight']]]],[[8],'value',[[7],[3,'HH']]]])
Z([3,'has-bg-item'])
Z([[9],[[9],[[9],[[9],[[8],'bgColor',[[7],[3,'bgColor']]],[[8],'color',[[7],[3,'color']]]],[[8],'bgWidth',[[7],[3,'bgWidth']]]],[[8],'bgHeight',[[7],[3,'bgHeight']]]],[[8],'value',[[7],[3,'MM']]]])
Z(z[11])
Z([[9],[[9],[[9],[[9],[[8],'bgColor',[[7],[3,'bgColor']]],[[8],'color',[[7],[3,'color']]]],[[8],'bgWidth',[[7],[3,'bgWidth']]]],[[8],'bgHeight',[[7],[3,'bgHeight']]]],[[8],'value',[[7],[3,'SS']]]])
Z(z[11])
Z([[9],[[9],[[9],[[9],[[8],'bgColor',[[7],[3,'bgColor']]],[[8],'color',[[7],[3,'color']]]],[[8],'bgWidth',[[7],[3,'bgWidth']]]],[[8],'bgHeight',[[7],[3,'bgHeight']]]],[[8],'value',[[7],[3,'DD']]]])
Z(z[11])
Z(z[4])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_7=true;
var x=['./sub-tile/common/components/countdown/index.wxml'];d_[x[0]]={}
d_[x[0]]["has-bg-item"]=function(e,s,r,gg){
var z=gz$gwx15_XC_7_1()
var b=x[0]+':has-bg-item'
r.wxVkey=b
gg.f=$gdc(f_["./sub-tile/common/components/countdown/index.wxml"],"",1)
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
var z=gz$gwx15_XC_7_1()
var o4B=_v()
_(r,o4B)
if(_oz(z,0,e,s,gg)){o4B.wxVkey=1
var a6B=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,3,e,s,gg)){t7B.wxVkey=1
}
var e8B=_v()
_(a6B,e8B)
if(_oz(z,4,e,s,gg)){e8B.wxVkey=1
}
t7B.wxXCkey=1
e8B.wxXCkey=1
_(o4B,a6B)
}
var l5B=_v()
_(r,l5B)
if(_oz(z,5,e,s,gg)){l5B.wxVkey=1
var b9B=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,8,e,s,gg)){o0B.wxVkey=1
}
var xAC=_v()
_(b9B,xAC)
if(_oz(z,9,e,s,gg)){xAC.wxVkey=1
var fCC=_v()
_(xAC,fCC)
var cDC=_oz(z,11,e,s,gg)
var hEC=_gd(x[0],cDC,e_,d_)
if(hEC){
var oFC=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
fCC.wxXCkey=3
hEC(oFC,oFC,fCC,gg)
gg.f=cur_globalf
}
else _w(cDC,x[0],1,615)
var cGC=_v()
_(xAC,cGC)
var oHC=_oz(z,13,e,s,gg)
var lIC=_gd(x[0],oHC,e_,d_)
if(lIC){
var aJC=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
cGC.wxXCkey=3
lIC(aJC,aJC,cGC,gg)
gg.f=cur_globalf
}
else _w(oHC,x[0],1,723)
var tKC=_v()
_(xAC,tKC)
var eLC=_oz(z,15,e,s,gg)
var bMC=_gd(x[0],eLC,e_,d_)
if(bMC){
var oNC=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
tKC.wxXCkey=3
bMC(oNC,oNC,tKC,gg)
gg.f=cur_globalf
}
else _w(eLC,x[0],1,831)
}
else{xAC.wxVkey=2
var xOC=_v()
_(xAC,xOC)
var oPC=_oz(z,17,e,s,gg)
var fQC=_gd(x[0],oPC,e_,d_)
if(fQC){
var cRC=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
xOC.wxXCkey=3
fQC(cRC,cRC,xOC,gg)
gg.f=cur_globalf
}
else _w(oPC,x[0],1,948)
}
var oBC=_v()
_(b9B,oBC)
if(_oz(z,18,e,s,gg)){oBC.wxVkey=1
}
o0B.wxXCkey=1
xAC.wxXCkey=1
oBC.wxXCkey=1
_(l5B,b9B)
}
o4B.wxXCkey=1
l5B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/countdown/index.wxml'] = [$gwx15_XC_7, './sub-tile/common/components/countdown/index.wxml'];else __wxAppCode__['sub-tile/common/components/countdown/index.wxml'] = $gwx15_XC_7( './sub-tile/common/components/countdown/index.wxml' );
	;__wxRoute = "sub-tile/common/components/countdown/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/countdown/index.js";define("sub-tile/common/components/countdown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{expireTime:{type:Number},color:{type:String},fontSize:{type:Number},startText:{type:String},endText:{type:String},type:{type:String,value:"default"},bgWidth:{type:Number,value:30},bgHeight:{type:Number,value:32},bgColor:{type:String,value:"#FF4A26"}},observers:{expireTime:function(){this.timer&&clearInterval(this.timer),this.init()}},attached:function(){this.timer&&clearInterval(this.timer),this.init()},detached:function(){clearInterval(this.timer)},data:{countdownText:"",timer:null,showCustomText:!0},methods:{init:function(){var t=this.properties,e=t.fontSize,i=t.startText,c=void 0===i?"":i,o=t.endText,n=void 0===o?"":o,a=t.type;this.leftSecs=0,this.setData({fontSize:e||24,startText:c||"",endText:n||"",type:a||"default",width:4*e}),this.countdown()},countdown:function(){var t=this,e=this.properties.expireTime;this.leftSecs=e-Math.floor((new Date).valueOf()/1e3);var i=function(){if(t.leftSecs<=0)return clearInterval(t.timer),void t.setData({countdownText:"00:00:00",HH:"00",MM:"00",SS:"00",DD:"0"});if(t.leftSecs<86400){var e=Math.floor(t.leftSecs/3600),i=Math.floor(t.leftSecs/60)%60,c=t.leftSecs%60;t.setData({countdownText:"".concat("0".concat(e).slice(-2),":").concat("0".concat(i).slice(-2),":").concat("0".concat(c).slice(-2)),HH:"".concat("0".concat(e).slice(-2)),MM:"".concat("0".concat(i).slice(-2)),SS:"".concat("0".concat(c).slice(-2)),DD:"0",showCustomText:!0})}else{var o="".concat(Math.floor(t.leftSecs/86400),"天后失效");o!==t.data.countdownText&&t.setData({countdownText:o,showCustomText:!1,HH:"00",MM:"00",SS:"00",DD:"".concat(Math.floor(t.leftSecs/86400))})}t.leftSecs-=1};i(),this.timer=setInterval((function(){i()}),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/countdown/index.js'});require("sub-tile/common/components/countdown/index.js");$gwx15_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_8 || [];
function gz$gwx15_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCardClick'])
Z([3,'panel coupon-card-item'])
Z([1,176])
Z([3,'widthFix'])
Z([3,'https://p0.meituan.net/travelcube/49c9ed31b13492dba932b57f43cfc5562721.png'])
Z([1,702])
Z([[6],[[7],[3,'coupon']],[3,'skuDiscountCouponUpperBound']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_8=true;
var x=['./sub-tile/common/components/coupon-card/index.wxml','../../../../pages/base-component/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_8_1()
var oTC=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var cUC=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var lWC=_mz(z,'lazyload-image',['height',2,'imgMode',1,'imgSrc',2,'width',3],[],e,s,gg)
_(cUC,lWC)
var oVC=_v()
_(cUC,oVC)
if(_oz(z,6,e,s,gg)){oVC.wxVkey=1
}
oVC.wxXCkey=1
_(r,cUC)
oTC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/coupon-card/index.wxml'] = [$gwx15_XC_8, './sub-tile/common/components/coupon-card/index.wxml'];else __wxAppCode__['sub-tile/common/components/coupon-card/index.wxml'] = $gwx15_XC_8( './sub-tile/common/components/coupon-card/index.wxml' );
	;__wxRoute = "sub-tile/common/components/coupon-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/coupon-card/index.js";define("sub-tile/common/components/coupon-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../adapter/index.js"),r=e(require("../../../../utils/throttle.js")),s=e(require("../../../../pages/component_base_mix.js")),o=e(require("../../../../utils/mix.js")),n={data:{},properties:{status:{type:String},coupon:{type:Object,value:{}},index:{type:Number},bannerLength:{type:Number},userGroup:{type:Object,value:{}},activityType:{type:String,value:""}},observers:{coupon:function(){this.bindShowLog()}},methods:{mv:function(){this.triggerEvent("lx",{type:"view",bid:"b_waimai_8p8cxg2p_mv",custom:this.getLxCommonLab()})},islogon:function(){return!!(0,i.getStore)().getState().user.token||((0,i.Login)({afterLoginAction:"activity-page-refresh"}),!1)},onCardClick:(0,r.default)((function(){if(this.islogon()){var e=this.properties.coupon.activityUuid,t=void 0===e?"":e;this.triggerEvent("message",{type:"jumpPage",payload:{routeOptions:{activityUuid:t,activityType:"friendAssistance",clickFrom:"list"}}}),this.triggerEvent("lx",{type:"click",bid:"b_waimai_8p8cxg2p_mc",custom:this.getLxCommonLab()})}}),500),onGrayBtnClick:(0,r.default)((function(){this.toast({message:"当前奖励今日领取次数达上限，明日再来"}),this.btnClickLxReport()}),500),onBtnClick:(0,r.default)((function(){if(this.islogon()){var e=this.properties.coupon;this.triggerEvent("message",{type:"startTeam",payload:{activityUuid:e.activityUuid,isRedirect:!1,shareImg:e.share&&e.share.shareImg,shareText:e.share&&e.share.shareText}}),this.btnClickLxReport()}}),500),btnClickLxReport:function(){this.triggerEvent("lx",{type:"click",bid:"b_waimai_9uhzylxn_mc",custom:t({btn_type:"button"},this.getLxCommonLab())})},getLxCommonLab:function(){var e=this.properties.coupon||{},t=e.activityUuid,i=e.channelURLKey;return{task_id:-999,progress_state:e.reachDailyLimit?"tomorrow":"free",list_goods_position:this.properties.index+1,page_index:1,activity_id:t||"",coupon_id:i||""}},bindShowLog:function(){var e=this;this.showObservers&&this.showObservers.disconnect(),this.showObservers=[];try{this.showObservers=this.createIntersectionObserver(),this.showObservers.relativeTo(".page-container").relativeToViewport().observe(".coupon-card-item",(function(){e.mv(),e.showObservers.disconnect()}))}catch(e){console.error("监听模块曝光失败",e)}}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,o.default)(n,s.default));
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/coupon-card/index.js'});require("sub-tile/common/components/coupon-card/index.js");$gwx15_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_9 || [];
function gz$gwx15_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([1,true])
Z([3,'container'])
Z([[2,'==='],[[6],[[7],[3,'dialog']],[3,'type']],[1,'teamlikeBigsale']])
Z([[2,'==='],[[6],[[7],[3,'dialog']],[3,'abtest']],[1,'group_A']])
Z([3,'bigSaleBtnClick'])
Z([3,'closeDialog'])
Z([3,'dynamicLxReport'])
Z([[7],[3,'countdownSecondsLeft']])
Z([[2,'==='],[[6],[[7],[3,'dialog']],[3,'abtest']],[1,'group_B']])
Z([a,[3,'big-sale-product-box bg-image bg-image-'],[[6],[[6],[[7],[3,'dialog']],[3,'goodsInfos']],[3,'length']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'countdownEnd']]],[[2,'>='],[[7],[3,'countdownSecondsLeft']],[1,0]]])
Z([3,'number'])
Z([3,'big-sale-dialog'])
Z(z[8])
Z([[6],[[7],[3,'dialog']],[3,'goodsInfos']])
Z([[6],[[7],[3,'item']],[3,'skuId']])
Z([3,'big-sale-product-price-content'])
Z([[6],[[6],[[7],[3,'item']],[3,'priceList']],[1,1]])
Z(z[18])
Z([[6],[[7],[3,'item']],[3,'originPrice']])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'dialog']],[3,'type']],[1,'teamlikeReward']],[[2,'==='],[[6],[[7],[3,'dialog']],[3,'type']],[1,'surprisePop']]],[[2,'==='],[[6],[[7],[3,'dialog']],[3,'type']],[1,'teamlikeActivity']]])
Z([3,'dialog-content-inner'])
Z([3,'header'])
Z([[2,'&&'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'dialog']],[3,'type']],[1,'surprisePop']],[[2,'==='],[[6],[[7],[3,'dialog']],[3,'type']],[1,'teamlikeActivity']]],[[6],[[6],[[7],[3,'dialog']],[3,'show']],[3,'topTitle']]])
Z([[6],[[6],[[7],[3,'dialog']],[3,'show']],[3,'title']])
Z([[2,'&&'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'dialog']],[3,'type']],[1,'surprisePop']],[[2,'==='],[[6],[[7],[3,'dialog']],[3,'type']],[1,'teamlikeActivity']]],[[6],[[6],[[7],[3,'dialog']],[3,'show']],[3,'icon']]])
Z([3,'content'])
Z([[2,'==='],[[6],[[6],[[7],[3,'dialog']],[3,'coupons']],[3,'length']],[1,1]])
Z([[8],'coupon',[[6],[[6],[[7],[3,'dialog']],[3,'coupons']],[1,0]]])
Z([3,'coupon-single'])
Z([[2,'>'],[[6],[[6],[[7],[3,'dialog']],[3,'coupons']],[3,'length']],[1,1]])
Z([[8],'coupons',[[6],[[7],[3,'dialog']],[3,'coupons']]])
Z([3,'coupon-mult'])
Z([3,'onClickCouponBtn'])
Z([3,'btn'])
Z([[6],[[7],[3,'dialog']],[3,'type']])
Z([[2,'==='],[[6],[[7],[3,'dialog']],[3,'type']],[1,'teamlikeActivity']])
Z([[6],[[6],[[7],[3,'dialog']],[3,'show']],[3,'buttonBubbleText']])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'dialog']],[3,'coupons']],[3,'length']],[1,1]],[[6],[[6],[[6],[[6],[[7],[3,'dialog']],[3,'coupons']],[1,0]],[3,'expireTimeMsg']],[1,0]]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'dialog']],[3,'type']],[1,'teamlikeReward']],[[6],[[6],[[7],[3,'dialog']],[3,'show']],[3,'bottomText']]])
Z(z[30])
Z(z[33])
Z([3,'index'])
Z([3,'coupon'])
Z([[7],[3,'coupons']])
Z([3,'coupon.couponViewId'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'couponType']],[1,'discount']],[[6],[[7],[3,'coupon']],[3,'subDesc']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_9=true;
var x=['./sub-tile/common/components/coupon-dialog/index.wxml','../../../../pages/base-component/toast.wxml'];d_[x[0]]={}
d_[x[0]]["coupon-single"]=function(e,s,r,gg){
var z=gz$gwx15_XC_9_1()
var b=x[0]+':coupon-single'
r.wxVkey=b
gg.f=$gdc(f_["./sub-tile/common/components/coupon-dialog/index.wxml"],"",1)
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
d_[x[0]]["coupon-mult"]=function(e,s,r,gg){
var z=gz$gwx15_XC_9_1()
var b=x[0]+':coupon-mult'
r.wxVkey=b
gg.f=$gdc(f_["./sub-tile/common/components/coupon-dialog/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
if(_oz(z,47,fE,oD,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
return cF
}
oB.wxXCkey=2
_2z(z,45,xC,e,s,gg,oB,'coupon','index','coupon.couponViewId')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_9_1()
var tYC=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var eZC=_v()
_(r,eZC)
if(_oz(z,0,e,s,gg)){eZC.wxVkey=1
var b1C=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,3,e,s,gg)){o2C.wxVkey=1
var x3C=_v()
_(o2C,x3C)
if(_oz(z,4,e,s,gg)){x3C.wxVkey=1
var f5C=_mz(z,'drawn-dynamic',['bind:btnClick',5,'bind:closeDialog',1,'bind:lx',2,'countdownSecondsLeft',3],[],e,s,gg)
_(x3C,f5C)
}
var o4C=_v()
_(o2C,o4C)
if(_oz(z,9,e,s,gg)){o4C.wxVkey=1
var c6C=_n('view')
_rz(z,c6C,'class',10,e,s,gg)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,11,e,s,gg)){h7C.wxVkey=1
var o8C=_mz(z,'time-count',['showType',12,'styleClass',1,'targetTime',2],[],e,s,gg)
_(h7C,o8C)
}
var c9C=_v()
_(c6C,c9C)
var o0C=function(aBD,lAD,tCD,gg){
var bED=_n('view')
_rz(z,bED,'class',17,aBD,lAD,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,18,aBD,lAD,gg)){oFD.wxVkey=1
}
var xGD=_v()
_(bED,xGD)
if(_oz(z,19,aBD,lAD,gg)){xGD.wxVkey=1
}
var oHD=_v()
_(bED,oHD)
if(_oz(z,20,aBD,lAD,gg)){oHD.wxVkey=1
}
oFD.wxXCkey=1
xGD.wxXCkey=1
oHD.wxXCkey=1
_(tCD,bED)
return tCD
}
c9C.wxXCkey=2
_2z(z,15,o0C,e,s,gg,c9C,'item','index','{{item.skuId}}')
h7C.wxXCkey=1
h7C.wxXCkey=3
_(o4C,c6C)
}
x3C.wxXCkey=1
x3C.wxXCkey=3
o4C.wxXCkey=1
o4C.wxXCkey=3
}
else{o2C.wxVkey=2
var fID=_v()
_(o2C,fID)
if(_oz(z,21,e,s,gg)){fID.wxVkey=1
var cJD=_n('view')
_rz(z,cJD,'class',22,e,s,gg)
var hKD=_n('view')
_rz(z,hKD,'class',23,e,s,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,24,e,s,gg)){oLD.wxVkey=1
}
var cMD=_v()
_(hKD,cMD)
if(_oz(z,25,e,s,gg)){cMD.wxVkey=1
var oND=_v()
_(cMD,oND)
if(_oz(z,26,e,s,gg)){oND.wxVkey=1
}
oND.wxXCkey=1
}
oLD.wxXCkey=1
cMD.wxXCkey=1
_(cJD,hKD)
var lOD=_n('view')
_rz(z,lOD,'class',27,e,s,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,28,e,s,gg)){aPD.wxVkey=1
var bSD=_v()
_(aPD,bSD)
var oTD=_oz(z,30,e,s,gg)
var xUD=_gd(x[0],oTD,e_,d_)
if(xUD){
var oVD=_1z(z,29,e,s,gg) || {}
var cur_globalf=gg.f
bSD.wxXCkey=3
xUD(oVD,oVD,bSD,gg)
gg.f=cur_globalf
}
else _w(oTD,x[0],1,3087)
}
var tQD=_v()
_(lOD,tQD)
if(_oz(z,31,e,s,gg)){tQD.wxVkey=1
var fWD=_v()
_(tQD,fWD)
var cXD=_oz(z,33,e,s,gg)
var hYD=_gd(x[0],cXD,e_,d_)
if(hYD){
var oZD=_1z(z,32,e,s,gg) || {}
var cur_globalf=gg.f
fWD.wxXCkey=3
hYD(oZD,oZD,fWD,gg)
gg.f=cur_globalf
}
else _w(cXD,x[0],1,3217)
}
var c1D=_mz(z,'view',['bind:tap',34,'class',1,'data-btntype',2],[],e,s,gg)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,37,e,s,gg)){o2D.wxVkey=1
var l3D=_v()
_(o2D,l3D)
if(_oz(z,38,e,s,gg)){l3D.wxVkey=1
}
l3D.wxXCkey=1
}
else{o2D.wxVkey=2
var a4D=_v()
_(o2D,a4D)
if(_oz(z,39,e,s,gg)){a4D.wxVkey=1
}
a4D.wxXCkey=1
}
o2D.wxXCkey=1
_(lOD,c1D)
var eRD=_v()
_(lOD,eRD)
if(_oz(z,40,e,s,gg)){eRD.wxVkey=1
}
aPD.wxXCkey=1
tQD.wxXCkey=1
eRD.wxXCkey=1
_(cJD,lOD)
_(fID,cJD)
}
fID.wxXCkey=1
}
o2C.wxXCkey=1
o2C.wxXCkey=3
_(eZC,b1C)
}
eZC.wxXCkey=1
eZC.wxXCkey=3
tYC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/coupon-dialog/index.wxml'] = [$gwx15_XC_9, './sub-tile/common/components/coupon-dialog/index.wxml'];else __wxAppCode__['sub-tile/common/components/coupon-dialog/index.wxml'] = $gwx15_XC_9( './sub-tile/common/components/coupon-dialog/index.wxml' );
	;__wxRoute = "sub-tile/common/components/coupon-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/coupon-dialog/index.js";define("sub-tile/common/components/coupon-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../../adapter/index.js"),n=require("../../../../api/index.js"),a=require("../../../../utils/nav.js"),s=e(require("../../../../utils/throttle.js")),r=e(require("../../../../pages/component_base_mix.js")),c=e(require("../../../../utils/mix.js")),u=e(require("../../../../utils/business/errorInfoReport.js")),l=o.wxAPI.navigateTo,d={properties:{activityUuid:{value:"",type:String},teamId:{value:"",type:String},type:{value:"",type:String},bigSaleCountdownEndTime:{value:0,type:Number}},data:{isShow:!1,countdownSecondsLeft:-1,countdownEnd:!1},attached:function(){this.fetchDialog()},detached:function(){clearTimeout(this.countDownSetTimeout)},ready:function(){},methods:{_dialogShow:function(){this.data.isShow?this.triggerEvent("lx",this.getDialogLogData("show","view")):this.triggerEvent("close")},dynamicLxReport:function(e){this.triggerEvent("lx",e.detail)},getDialogLogData:function(e,t){var i=this.data.dialog,o=i.type,n=i.coupons,a=i.abtest,s=i.goodsInfos,r=void 0===s?[]:s,c=null;if("teamlikeBigsale"===o){var u={type:"view",bid:{group_A:"b_waimai_vzfcs32o_mv",group_B:"b_waimai_g60vs3jp_mv"}[a]};return"group_B"===a&&(u.custom={sku_number:r.length}),u}return"teamlikeActivity"===o?c="share":"surprisePop"===o?c="coupon":n&&n.length>1?c="success_more":n&&1===n.length&&(c="success_single"),{type:t,bid:{close:"b_waimai_oesfhdkq_mc",goUse:"b_waimai_3u0t5wto_mc",show:"b_waimai_3u0t5wto_mv"}[e],custom:{pop_type:c,coupon_id:this.douhaoStr(n,"channelURLKey")}}},douhaoStr:function(e,t){var i=[];return(e||[]).forEach((function(e){i.push(e[t])})),i.join(",")},_dialogClick:function(e){this.triggerEvent("lx",this.getDialogLogData(e,"click"))},fetchDialog:function(){var e=this;return i(t().mark((function i(){var o,a,s,r,c,l,d,g;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=e.data,a=o.activityUuid,s=o.type,r=o.teamId,t.prev=1,t.next=4,(0,n.helpModuleDialog)({page:s,activityUuid:a,teamId:r});case 4:c=t.sent,e.handleDialogData(c),t.next=12;break;case 8:t.prev=8,t.t0=t.catch(1),t.t0.code?(l=t.t0.code,d=t.t0.msg,u.default.raptorSetMetric("SGSubTilePopDialogApiFail",1,{code:l,msg:d})):(g=t.t0 instanceof Error?"".concat(t.t0):t.t0,u.default.reportErrorInfo("sg-subtile-pop-dialog-js-error",g)),e.triggerEvent("close");case 12:case"end":return t.stop()}}),i,null,[[1,8]])})))()},turnTimeToTipText:function(e){var t,i="";if(e>86400)i="".concat(Math.floor(e/86400)),t="天后失效";else if(e<=0)i="00:00:00",t="后失效";else{var o=Math.floor(e/3600),n=Math.floor(e%3600/60),a=Math.floor(e%3600%60);o=1===String(o).length?"0".concat(o):o,n=1===String(n).length?"0".concat(n):n,a=1===String(a).length?"0".concat(a):a,i="".concat(o,":").concat(n,":").concat(a),t="后失效"}return[i,t]},setTimeDown:function(e){var t=this,i=!1;(e.coupons||[]).forEach((function(e){e.isNeedTimeDown=e.leftSecs<=86400&&e.leftSecs>0,e.isNeedTimeDown&&(i=!0),e.expireTimeMsg=t.turnTimeToTipText(e.leftSecs)})),this.timeCounter=setTimeout((function(){t.timeCounter=null;var o={};(e.coupons||[]).forEach((function(e,i){o["dialog.coupons[".concat(i,"].expireTimeMsg")]=t.turnTimeToTipText(e.leftSecs),e.leftSecs-=1})),t.setData(o,(function(){i&&t.setTimeDown(e)}))}),1e3)},handleDialogData:function(e){var t,i=this,o=null,n=!1;if(e&&e.pop&&e.pop.length){var a=(o=e.pop[0])||{},s=a.type,r=a.abtest,c=a.show;if("teamlikeBigsale"===s)n=!0,t=this.properties.bigSaleCountdownEndTime-Math.floor((new Date).valueOf()/1e3),this.handleCountdown(t),"group_B"===r&&(o.goodsInfos||[]).forEach((function(e){e.priceList=e.price.split(".")})),c&&c.toast&&wx.nextTick((function(){i.toast({message:c.toast})}));else n=!(!o.coupons||!o.coupons.length),(o.coupons||[]).forEach((function(e){"discount"===e.couponType?e.value/=1e3:e.value/=100,1===o.coupons.length&&e.name.length>11&&(e.name="".concat(e.name.slice(0,11),"..."))})),this.timeCounter=null,this.setTimeDown(o)}this.setData({dialog:o,isShow:n}),this._dialogShow()},handleCountdown:function(e){var t=this;if(!(e<=0&&this.data.countdownSecondsLeft>=0)){this.setData({countdownSecondsLeft:e});setTimeout((function e(){var i=t.data.countdownSecondsLeft-1;i>=0&&(t.setData({countdownSecondsLeft:i}),i>0?t.countDownSetTimeout=setTimeout(e,1e3):setTimeout((function(){t.setData({countdownEnd:!0})}),1e3))}),1e3)}},goCouponPoiUse:function(e){l({url:e})},oneBigSaleBtnClick:function(e){var t=(e.currentTarget||{}).dataset,i=(void 0===t?{}:t).index,o=this.data.dialog.goodsInfos[i],n=o.spuId,a=o.skuId,s=o.poiIdStr,r=o.scheme;r&&l({url:r}),this.triggerEvent("lx",{type:"click",bid:"b_waimai_4wup40py_mc",custom:{index:i,poi_id:s,sku_id:a,spu_id:n}}),this.closeDialog()},bigSaleBtnClick:function(){var e=this.data.dialog,t=e.scheme,i=e.goodsInfos,o=e.abtest;t&&l({url:t}),"group_B"===o&&this.triggerEvent("lx",{type:"click",bid:"b_waimai_7o2z2t8w_mc",custom:{sku_number:i.length}}),this.closeDialog()},onCloseBtnClick:function(){this._dialogClick("close"),this.closeDialog()},closeDialog:function(){this.triggerEvent("close")},shareFriend:function(){var e=this.data.dialog.activityUuid;this.triggerEvent("message",{type:"startTeam",payload:{isRedirect:!0,activityUuid:e}})},onClickCouponBtn:(0,s.default)((function(){var e=this,t=this.data.dialog,i=t.type,o=t.coupons,n=t.scheme;switch(i){case"teamlikeReward":case"surprisePop":o&&1===o.length?(0,a.goByScheme)(o[0].scheme):n?(0,a.goByScheme)(n):(0,a.goMarketHomePage)();break;case"teamlikeActivity":this.shareFriend()}this._dialogClick("goUse"),setTimeout((function(){e.closeDialog()}),500)}),500)}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,c.default)(d,r.default));
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/coupon-dialog/index.js'});require("sub-tile/common/components/coupon-dialog/index.js");$gwx15_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_10 || [];
function gz$gwx15_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'listType']],[1,'sg_tile_act_friend_list']])
Z([3,'tileActivityContainerOnLXEvent'])
Z([3,'tileActivityContainerOnMessage'])
Z([a,[3,'itemComp_'],[[7],[3,'screenListIndex']],[3,'_'],[[7],[3,'innerIndex']],[3,' custom_item']])
Z([[7],[3,'item']])
Z([a,z[3][1],z[3][2],z[3][3],z[3][4]])
Z([[7],[3,'index']])
Z([[12],[[6],[[7],[3,'judge']],[3,'getStatus']],[[5],[[5],[[6],[[7],[3,'item']],[3,'status']]],[[6],[[7],[3,'item']],[3,'couponStatus']]]])
Z([[2,'==='],[[7],[3,'listType']],[1,'sg_tile_act_receive_free_list']])
Z([[7],[3,'activityType']])
Z([[7],[3,'bannerLength']])
Z(z[1])
Z(z[2])
Z([a,z[3][1],z[3][2],z[3][3],z[3][4],[3,' item custom_item']])
Z(z[4])
Z([a,z[3][1],z[3][2],z[3][3],z[3][4]])
Z(z[6])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'couponType']],[1,'money']],[1,'active'],[1,'default']])
Z([[7],[3,'userGroup']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_10=true;
var x=['./sub-tile/common/components/customItem/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_10_1()
var e6D=_v()
_(r,e6D)
if(_oz(z,0,e,s,gg)){e6D.wxVkey=1
var o8D=_mz(z,'activity-record-coupon-card',['bind:lx',1,'bind:message',1,'class',2,'coupon',3,'id',4,'index',5,'status',6],[],e,s,gg)
_(e6D,o8D)
}
var b7D=_v()
_(r,b7D)
if(_oz(z,8,e,s,gg)){b7D.wxVkey=1
var x9D=_mz(z,'coupon-card',['activityType',9,'bannerLength',1,'bind:lx',2,'bind:message',3,'class',4,'coupon',5,'id',6,'index',7,'status',8,'userGroup',9],[],e,s,gg)
_(b7D,x9D)
}
e6D.wxXCkey=1
e6D.wxXCkey=3
b7D.wxXCkey=1
b7D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/customItem/index.wxml'] = [$gwx15_XC_10, './sub-tile/common/components/customItem/index.wxml'];else __wxAppCode__['sub-tile/common/components/customItem/index.wxml'] = $gwx15_XC_10( './sub-tile/common/components/customItem/index.wxml' );
	;__wxRoute = "sub-tile/common/components/customItem/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/customItem/index.js";define("sub-tile/common/components/customItem/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{listType:{type:String},item:{type:Object,value:{}},extraData:{type:Object,value:{}},innerIndex:{type:Number,value:-1},screenListIndex:{type:Number,value:-1},lastItem:{value:{},type:Object},nextItem:{value:{},type:Object},platform:{value:"android",type:String},exp:{value:{},type:Object},bannerLength:{type:Number},index:{type:Number},couponOrMoneyBannerLength:{type:Number},userGroup:{type:Object,value:{}},activityType:{type:String,value:""}},data:{},methods:{tileActivityContainerOnMessage:function(e){var t=e.type,n=e.detail;this.triggerEvent(t,n)},tileActivityContainerOnLXEvent:function(e){var t=e.type,n=e.detail;this.triggerEvent(t,n)}}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/customItem/index.js'});require("sub-tile/common/components/customItem/index.js");$gwx15_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_11 || [];
function gz$gwx15_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_11=true;
var x=['./sub-tile/common/components/default-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_11_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/default-card/index.wxml'] = [$gwx15_XC_11, './sub-tile/common/components/default-card/index.wxml'];else __wxAppCode__['sub-tile/common/components/default-card/index.wxml'] = $gwx15_XC_11( './sub-tile/common/components/default-card/index.wxml' );
	;__wxRoute = "sub-tile/common/components/default-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/default-card/index.js";define("sub-tile/common/components/default-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/nav.js");require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{picMode:String,btnMode:String,clickMode:String,texts:{type:Array,value:[]},btnText:String},observers:{picMode:function(e){var t="";switch(e){case"left":t="https://p0.meituan.net/travelcube/135b9cb799ce495ba190680bd45e5bd012399.png";break;case"center":t="https://p1.meituan.net/travelcube/47221a35b8274547728fac65951b69fe14769.png";break;case"right":t="https://p0.meituan.net/travelcube/c1d90160479b0c3dc970ba80e1d6b23111875.png"}this.setData({pic:t})},btnMode:function(e){var t="",i="";switch(e){case"long":t="width: 520rpx; height: 90rpx;",i="height: 90rpx; line-height: 90rpx";break;case"short":t="width: 160rpx; height: 72rpx; border-radius: 10rpx",i="height: 72rpx; line-height: 72rpx"}this.setData({btnStyle:t,textStyle:i})}},data:{pic:"",btnStyle:"",textStyle:""},methods:{click:function(){var t=this.properties.clickMode;switch(t){case"list":this.triggerEvent("message",{type:"jumpPage",payload:{routeOptions:{activityType:"friendAssistanceList"}}});break;case"home":(0,e.goMarketHomePage)();break;case"address":(0,e.goAddressSelect)();break;case"login":this.triggerEvent("message",{type:"goLogin"})}this.triggerEvent("btnClick",t)}}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/default-card/index.js'});require("sub-tile/common/components/default-card/index.js");$gwx15_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_12 || [];
function gz$gwx15_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'Lottery-container'])
Z([[2,'!'],[[7],[3,'hasDrawn']]])
Z([3,'riffle-wrap4  riffle-ani4'])
Z([1,true])
Z([3,'https://p0.meituan.net/mpe/e2022aacb989f505257597fe86c627b178147.png'])
Z([[9],[[8],'width',[1,'232rpx']],[[8],'height',[1,'323rpx']]])
Z([3,'riffle-wrap3  riffle-ani3'])
Z(z[3])
Z(z[4])
Z(z[5])
Z([3,'riffle-wrap2  riffle-ani2'])
Z(z[3])
Z(z[4])
Z(z[5])
Z([3,'riffle-wrap1'])
Z(z[3])
Z([3,'https://p0.meituan.net/mpe/7752e9d5251fde3067ab6e4b3fdac50c24310.png'])
Z([[9],[[8],'width',[1,'578rpx']],[[8],'height',[1,'165rpx']]])
Z([[7],[3,'canDrawn']])
Z([3,'Lottery-wrap7  Lottery-ani7'])
Z(z[3])
Z(z[16])
Z(z[17])
Z([3,'Lottery-wrap6  Lottery-ani6'])
Z(z[3])
Z([3,'https://p0.meituan.net/mpe/bf2dbbc00d335e3ded4ae41628734ff558188.png'])
Z([a,[3,'left: '],[[7],[3,'nineDiscountleft']],[3,'rpx']])
Z(z[5])
Z([3,'Lottery-wrap5  Lottery-ani5'])
Z(z[3])
Z(z[4])
Z([a,z[26][1],z[26][2],z[26][3]])
Z(z[5])
Z([3,'Lottery-wrap4  Lottery-ani4'])
Z(z[3])
Z([3,'https://p0.meituan.net/mpe/901593ce60fd269a64f7787c93772db657873.png'])
Z([a,z[26][1],[[7],[3,'sevenDiscountleft']],z[26][3]])
Z(z[5])
Z([3,'Lottery-wrap3  Lottery-ani3'])
Z(z[3])
Z(z[4])
Z([a,z[26][1],z[36][2],z[26][3]])
Z(z[5])
Z([3,'Lottery-wrap2  Lottery-ani2'])
Z(z[3])
Z([3,'https://p0.meituan.net/mpe/ab1e084fc00fe6e79775dd352e26439158604.png'])
Z([a,z[26][1],[[7],[3,'pennyLeft']],z[26][3]])
Z(z[5])
Z([3,'Lottery-wrap1  Lottery-ani1'])
Z(z[3])
Z(z[4])
Z([a,z[26][1],z[46][2],z[26][3]])
Z(z[5])
Z([3,'three-container'])
Z([3,'three-wrap8  three-ani8'])
Z(z[3])
Z([3,'https://p0.meituan.net/mpe/7a92bf4a9c38b94a5c75489e5ef0046c894332.png'])
Z([[9],[[8],'width',[1,'1565rpx']],[[8],'height',[1,'1565rpx']]])
Z([3,'three-wrap7  three-ani7'])
Z(z[3])
Z([3,'https://p0.meituan.net/mpe/7f4f3924983ab58543fa0539879dd20a213435.png'])
Z([[9],[[8],'width',[1,'1103rpx']],[[8],'height',[1,'975rpx']]])
Z([3,'three-wrap6  three-ani6'])
Z(z[3])
Z([3,'https://p0.meituan.net/mpe/3aef8830a717fe3965f8d82319b56e6376538.png'])
Z([[9],[[8],'width',[1,'968rpx']],[[8],'height',[1,'830rpx']]])
Z([3,'three-wrap5  three-ani5'])
Z(z[3])
Z([3,'https://p0.meituan.net/mpe/5e2261303a61a73d299ce7aae55c6b1c258681.png'])
Z([[9],[[8],'width',[1,'620rpx']],[[8],'height',[1,'674rpx']]])
Z([3,'three-wrap4  three-ani4'])
Z(z[3])
Z([3,'https://p0.meituan.net/mpe/d5ccb86326e0847c2fec5837b321872f4886.png'])
Z([[9],[[8],'width',[1,'51rpx']],[[8],'height',[1,'75rpx']]])
Z([3,'three-wrap3  three-ani3'])
Z(z[3])
Z([3,'https://p0.meituan.net/mpe/dc559d2e6be9c5558be01a6211bdf67c2469.png'])
Z([[9],[[8],'width',[1,'33rpx']],[[8],'height',[1,'48rpx']]])
Z([3,'three-wrap2  three-ani2'])
Z(z[3])
Z([3,'https://p0.meituan.net/mpe/f82cdb867339e4bbd1e6083403ae9a7113085.png'])
Z([[9],[[8],'width',[1,'380rpx']],[[8],'height',[1,'59rpx']]])
Z([[2,'>='],[[7],[3,'countdownSecondsLeft']],[1,0]])
Z([3,'number'])
Z([3,'big-sale-dynamic-dialog'])
Z([[7],[3,'countdownSecondsLeft']])
Z([3,'star-gif'])
Z(z[3])
Z([3,'https://p0.meituan.net/travelcube/f9227739d23647c5c2d094c8b0d33606117520.gif'])
Z([[9],[[8],'width',[1,'750rpx']],[[8],'height',[1,'1624rpx']]])
Z([3,'closeDialog'])
Z([3,'close-btn'])
Z(z[3])
Z([3,'https://p1.meituan.net/travelcube/a6416e742b7c8f8f9e150bcccffdf223810.png'])
Z([[9],[[8],'width',[1,'80rpx']],[[8],'height',[1,'80rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_12=true;
var x=['./sub-tile/common/components/drawn-dynamic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_12_1()
var cBE=_n('view')
_rz(z,cBE,'class',0,e,s,gg)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,1,e,s,gg)){hCE.wxVkey=1
var cEE=_mz(z,'bitc-image',['class',2,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(hCE,cEE)
var oFE=_mz(z,'bitc-image',['class',6,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(hCE,oFE)
var lGE=_mz(z,'bitc-image',['class',10,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(hCE,lGE)
var aHE=_mz(z,'bitc-image',['class',14,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(hCE,aHE)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,18,e,s,gg)){oDE.wxVkey=1
}
oDE.wxXCkey=1
}
else{hCE.wxVkey=2
var tIE=_mz(z,'bitc-image',['class',19,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(hCE,tIE)
var eJE=_mz(z,'bitc-image',['class',23,'isBlockImg',1,'src',2,'style',3,'webpConf',4],[],e,s,gg)
_(hCE,eJE)
var bKE=_mz(z,'bitc-image',['class',28,'isBlockImg',1,'src',2,'style',3,'webpConf',4],[],e,s,gg)
_(hCE,bKE)
var oLE=_mz(z,'bitc-image',['class',33,'isBlockImg',1,'src',2,'style',3,'webpConf',4],[],e,s,gg)
_(hCE,oLE)
var xME=_mz(z,'bitc-image',['class',38,'isBlockImg',1,'src',2,'style',3,'webpConf',4],[],e,s,gg)
_(hCE,xME)
var oNE=_mz(z,'bitc-image',['class',43,'isBlockImg',1,'src',2,'style',3,'webpConf',4],[],e,s,gg)
_(hCE,oNE)
var fOE=_mz(z,'bitc-image',['class',48,'isBlockImg',1,'src',2,'style',3,'webpConf',4],[],e,s,gg)
_(hCE,fOE)
var cPE=_n('view')
_rz(z,cPE,'class',53,e,s,gg)
var oRE=_mz(z,'bitc-image',['class',54,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(cPE,oRE)
var cSE=_mz(z,'bitc-image',['class',58,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(cPE,cSE)
var oTE=_mz(z,'bitc-image',['class',62,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(cPE,oTE)
var lUE=_mz(z,'bitc-image',['class',66,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(cPE,lUE)
var aVE=_mz(z,'bitc-image',['class',70,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(cPE,aVE)
var tWE=_mz(z,'bitc-image',['class',74,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(cPE,tWE)
var eXE=_mz(z,'bitc-image',['class',78,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(cPE,eXE)
var hQE=_v()
_(cPE,hQE)
if(_oz(z,82,e,s,gg)){hQE.wxVkey=1
var bYE=_mz(z,'time-count',['showType',83,'styleClass',1,'targetTime',2],[],e,s,gg)
_(hQE,bYE)
}
var oZE=_mz(z,'bitc-image',['class',86,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(cPE,oZE)
var x1E=_mz(z,'view',['bind:tap',90,'class',1],[],e,s,gg)
var o2E=_mz(z,'bitc-image',['isBlockImg',92,'src',1,'webpConf',2],[],e,s,gg)
_(x1E,o2E)
_(cPE,x1E)
hQE.wxXCkey=1
hQE.wxXCkey=3
_(hCE,cPE)
}
hCE.wxXCkey=1
hCE.wxXCkey=3
hCE.wxXCkey=3
_(r,cBE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/drawn-dynamic/index.wxml'] = [$gwx15_XC_12, './sub-tile/common/components/drawn-dynamic/index.wxml'];else __wxAppCode__['sub-tile/common/components/drawn-dynamic/index.wxml'] = $gwx15_XC_12( './sub-tile/common/components/drawn-dynamic/index.wxml' );
	;__wxRoute = "sub-tile/common/components/drawn-dynamic/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/drawn-dynamic/index.js";define("sub-tile/common/components/drawn-dynamic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{countdownSecondsLeft:{type:Number,value:0}},data:{canDrawn:!1,pennyLeft:25,sevenDiscountleft:493,nineDiscountleft:259,hasDrawn:!1},timeout:null,attached:function(){var t=this;setTimeout((function(){t.setData({canDrawn:!0})}),2100)},detached:function(){clearTimeout(this.timeout)},methods:{drawn:function(t){var e=this,i=(t.currentTarget.dataset||{}).index,n=Math.round(Math.random()),a=25,c=[259,493];"2"===i&&(a=259,c=[25,493]),"3"===i&&(a=493,c=[259,25]),this.setData({hasDrawn:!0,pennyLeft:a,sevenDiscountleft:c[n],nineDiscountleft:c[1-n]}),this.timeout=setTimeout((function(){e.triggerEvent("btnClick")}),6e3),this.triggerEvent("lx",{type:"click",bid:"b_waimai_crkjl9qu_mc"})},btnClick:function(){this.triggerEvent("lx",{type:"click",bid:"b_waimai_9gbngdax_mc"}),clearTimeout(this.timeout),this.triggerEvent("btnClick")},closeDialog:function(){clearTimeout(this.timeout),this.triggerEvent("closeDialog")}}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/drawn-dynamic/index.js'});require("sub-tile/common/components/drawn-dynamic/index.js");$gwx15_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_13 || [];
function gz$gwx15_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_13=true;
var x=['./sub-tile/common/components/gif-float/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/gif-float/index.wxml'] = [$gwx15_XC_13, './sub-tile/common/components/gif-float/index.wxml'];else __wxAppCode__['sub-tile/common/components/gif-float/index.wxml'] = $gwx15_XC_13( './sub-tile/common/components/gif-float/index.wxml' );
	;__wxRoute = "sub-tile/common/components/gif-float/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/gif-float/index.js";define("sub-tile/common/components/gif-float/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{tileProps:{type:Object}}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/gif-float/index.js'});require("sub-tile/common/components/gif-float/index.js");$gwx15_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_14 || [];
function gz$gwx15_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'team']],[[6],[[7],[3,'team']],[3,'fallBack']]],[[6],[[6],[[7],[3,'team']],[3,'fallBack']],[3,'type']]])
Z([[8],'team',[[7],[3,'team']]])
Z([3,'default'])
Z([[2,'&&'],[[7],[3,'team']],[[6],[[7],[3,'team']],[3,'activityUuid']]])
Z([[6],[[7],[3,'team']],[3,'isLeader']])
Z([3,'owner-container'])
Z([[9],[[8],'team',[[7],[3,'team']]],[[8],'endTime',[[7],[3,'endTime']]]])
Z([3,'owner-coupon'])
Z([3,'owner-act'])
Z([[9],[[9],[[8],'team',[[7],[3,'team']]],[[8],'mBottom',[1,40]]],[[8],'minHeight',[1,30]]])
Z([3,'owner-button'])
Z([[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'doing']])
Z([3,'#222426'])
Z([[6],[[7],[3,'team']],[3,'expireTime']])
Z([3,'28'])
Z([3,'助力倒计时 '])
Z([[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'fail']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'memberList',[[7],[3,'memberList']]],[[8],'team',[[7],[3,'team']]]],[[8],'shareOptions',[[7],[3,'shareOptions']]]],[[8],'avatarWidth',[1,90]]],[[8],'textWidth',[1,146]]],[[8],'space',[1,16]]])
Z([3,'help-user'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'doing']],[[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'prepared']]])
Z([[9],[[9],[[9],[[8],'team',[[7],[3,'team']]],[[8],'showPop',[[7],[3,'showPop']]]],[[8],'userGroup',[[7],[3,'userGroup']]]],[[8],'styleType',[1,'style1']]])
Z([3,'visitor-module'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_14=true;
var x=['./sub-tile/common/components/help-modal/style-1/index.wxml','../common/template/index.wxml','../../../../../pages/base-component/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_14_1()
var h5E=e_[x[0]].i
var o6E=e_[x[0]].j
_ai(h5E,x[1],e_,x[0],1,1)
_ic(x[2],e_,x[0],e,s,r,gg);
var c7E=_v()
_(r,c7E)
if(_oz(z,0,e,s,gg)){c7E.wxVkey=1
var o8E=_v()
_(c7E,o8E)
var l9E=_oz(z,2,e,s,gg)
var a0E=_gd(x[0],l9E,e_,d_)
if(a0E){
var tAF=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
o8E.wxXCkey=3
a0E(tAF,tAF,o8E,gg)
gg.f=cur_globalf
}
else _w(l9E,x[0],1,121)
}
else if(_oz(z,3,e,s,gg)){c7E.wxVkey=2
var eBF=_v()
_(c7E,eBF)
if(_oz(z,4,e,s,gg)){eBF.wxVkey=1
var bCF=_n('view')
_rz(z,bCF,'class',5,e,s,gg)
var xEF=_v()
_(bCF,xEF)
var oFF=_oz(z,7,e,s,gg)
var fGF=_gd(x[0],oFF,e_,d_)
if(fGF){
var cHF=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
xEF.wxXCkey=3
fGF(cHF,cHF,xEF,gg)
gg.f=cur_globalf
}
else _w(oFF,x[0],1,450)
var hIF=_n('view')
_rz(z,hIF,'class',8,e,s,gg)
var oLF=_v()
_(hIF,oLF)
var lMF=_oz(z,10,e,s,gg)
var aNF=_gd(x[0],lMF,e_,d_)
if(aNF){
var tOF=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
oLF.wxXCkey=3
aNF(tOF,tOF,oLF,gg)
gg.f=cur_globalf
}
else _w(lMF,x[0],1,790)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,11,e,s,gg)){oJF.wxVkey=1
var ePF=_mz(z,'count-down',['color',12,'expireTime',1,'fontSize',2,'startText',3],[],e,s,gg)
_(oJF,ePF)
}
var cKF=_v()
_(hIF,cKF)
if(_oz(z,16,e,s,gg)){cKF.wxVkey=1
}
var bQF=_v()
_(hIF,bQF)
var oRF=_oz(z,18,e,s,gg)
var xSF=_gd(x[0],oRF,e_,d_)
if(xSF){
var oTF=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
bQF.wxXCkey=3
xSF(oTF,oTF,bQF,gg)
gg.f=cur_globalf
}
else _w(oRF,x[0],1,1173)
oJF.wxXCkey=1
oJF.wxXCkey=3
cKF.wxXCkey=1
_(bCF,hIF)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,19,e,s,gg)){oDF.wxVkey=1
}
oDF.wxXCkey=1
_(eBF,bCF)
}
else{eBF.wxVkey=2
var fUF=_v()
_(eBF,fUF)
var cVF=_oz(z,21,e,s,gg)
var hWF=_gd(x[0],cVF,e_,d_)
if(hWF){
var oXF=_1z(z,20,e,s,gg) || {}
var cur_globalf=gg.f
fUF.wxXCkey=3
hWF(oXF,oXF,fUF,gg)
gg.f=cur_globalf
}
else _w(cVF,x[0],1,1490)
}
eBF.wxXCkey=1
eBF.wxXCkey=3
}
c7E.wxXCkey=1
c7E.wxXCkey=3
h5E.pop()
o6E.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/help-modal/style-1/index.wxml'] = [$gwx15_XC_14, './sub-tile/common/components/help-modal/style-1/index.wxml'];else __wxAppCode__['sub-tile/common/components/help-modal/style-1/index.wxml'] = $gwx15_XC_14( './sub-tile/common/components/help-modal/style-1/index.wxml' );
	;__wxRoute = "sub-tile/common/components/help-modal/style-1/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/help-modal/style-1/index.js";define("sub-tile/common/components/help-modal/style-1/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,r=e(require("../../../../../utils/mix.js")),i=e(require("../../../../../pages/component_base_mix.js")),s={behaviors:[require("../common/behavior.js")],properties:{},data:{},methods:{}};require("../../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,r.default)(s,i.default));
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/help-modal/style-1/index.js'});require("sub-tile/common/components/help-modal/style-1/index.js");$gwx15_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_15 || [];
function gz$gwx15_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'team']],[[6],[[7],[3,'team']],[3,'fallBack']]],[[6],[[6],[[7],[3,'team']],[3,'fallBack']],[3,'type']]])
Z([[8],'team',[[7],[3,'team']]])
Z([3,'default'])
Z([[2,'&&'],[[7],[3,'team']],[[6],[[7],[3,'team']],[3,'activityUuid']]])
Z([[6],[[7],[3,'team']],[3,'isLeader']])
Z([3,'owner-container'])
Z([3,'activity-info'])
Z([3,'desc-box'])
Z([[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'doing']])
Z([3,'#FFFFFF'])
Z([3,'后失效'])
Z([[6],[[7],[3,'team']],[3,'expireTime']])
Z([3,'22'])
Z([3,'has-bg'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'team']],[3,'status']],[1,'success']],[[2,'==='],[[6],[[6],[[7],[3,'team']],[3,'leaderCoupon']],[3,'couponStatus']],[1,'online']]])
Z(z[9])
Z(z[10])
Z([[6],[[6],[[7],[3,'team']],[3,'leaderCoupon']],[3,'etime']])
Z(z[12])
Z(z[13])
Z([[9],[[8],'team',[[7],[3,'team']]],[[8],'endTime',[[7],[3,'endTime']]]])
Z([3,'owner-coupon-style-2'])
Z([[2,'&&'],[[6],[[7],[3,'team']],[3,'poiBlock']],[[6],[[6],[[7],[3,'team']],[3,'poiBlock']],[3,'count']]])
Z([[8],'poiBlock',[[6],[[7],[3,'team']],[3,'poiBlock']]])
Z([3,'canuse-poi-list'])
Z([3,'owner-act'])
Z([[9],[[9],[[8],'team',[[7],[3,'team']]],[[8],'mBottom',[1,24]]],[[8],'minHeight',[1,0]]])
Z([3,'owner-button'])
Z([[9],[[9],[[9],[[9],[[9],[[8],'memberList',[[7],[3,'memberList']]],[[8],'team',[[7],[3,'team']]]],[[8],'shareOptions',[[7],[3,'shareOptions']]]],[[8],'avatarWidth',[1,70]]],[[8],'textWidth',[1,128]]],[[8],'space',[1,8]]])
Z([3,'help-user'])
Z([[9],[[9],[[9],[[8],'team',[[7],[3,'team']]],[[8],'showPop',[[7],[3,'showPop']]]],[[8],'userGroup',[[7],[3,'userGroup']]]],[[8],'styleType',[1,'style2']]])
Z([3,'visitor-module'])
Z(z[24])
Z([3,'scrollToNearPoi'])
Z([3,'canuse-poi-container'])
Z([[6],[[7],[3,'poiBlock']],[3,'imgList']])
Z([3,'item'])
Z([[2,'<'],[[7],[3,'index']],[1,5]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_15=true;
var x=['./sub-tile/common/components/help-modal/style-2/index.wxml','../common/template/index.wxml','../../../../../pages/base-component/toast.wxml'];d_[x[0]]={}
d_[x[0]]["canuse-poi-list"]=function(e,s,r,gg){
var z=gz$gwx15_XC_15_1()
var b=x[0]+':canuse-poi-list'
r.wxVkey=b
gg.f=$gdc(f_["./sub-tile/common/components/help-modal/style-2/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',33,'class',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,37,cF,fE,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
return hG
}
xC.wxXCkey=2
_2z(z,35,oD,e,s,gg,xC,'item','index','item')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_15_1()
var oZF=e_[x[0]].i
var l1F=e_[x[0]].j
_ai(oZF,x[1],e_,x[0],1,1)
_ic(x[2],e_,x[0],e,s,r,gg);
var a2F=_v()
_(r,a2F)
if(_oz(z,0,e,s,gg)){a2F.wxVkey=1
var t3F=_v()
_(a2F,t3F)
var e4F=_oz(z,2,e,s,gg)
var b5F=_gd(x[0],e4F,e_,d_)
if(b5F){
var o6F=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
t3F.wxXCkey=3
b5F(o6F,o6F,t3F,gg)
gg.f=cur_globalf
}
else _w(e4F,x[0],1,121)
}
else if(_oz(z,3,e,s,gg)){a2F.wxVkey=2
var x7F=_v()
_(a2F,x7F)
if(_oz(z,4,e,s,gg)){x7F.wxVkey=1
var o8F=_n('view')
_rz(z,o8F,'class',5,e,s,gg)
var f9F=_n('view')
_rz(z,f9F,'class',6,e,s,gg)
var hAG=_n('view')
_rz(z,hAG,'class',7,e,s,gg)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,8,e,s,gg)){oBG.wxVkey=1
var oDG=_mz(z,'count-down',['color',9,'endText',1,'expireTime',2,'fontSize',3,'type',4],[],e,s,gg)
_(oBG,oDG)
}
var cCG=_v()
_(hAG,cCG)
if(_oz(z,14,e,s,gg)){cCG.wxVkey=1
var lEG=_mz(z,'count-down',['color',15,'endText',1,'expireTime',2,'fontSize',3,'type',4],[],e,s,gg)
_(cCG,lEG)
}
oBG.wxXCkey=1
oBG.wxXCkey=3
cCG.wxXCkey=1
cCG.wxXCkey=3
_(f9F,hAG)
var aFG=_v()
_(f9F,aFG)
var tGG=_oz(z,21,e,s,gg)
var eHG=_gd(x[0],tGG,e_,d_)
if(eHG){
var bIG=_1z(z,20,e,s,gg) || {}
var cur_globalf=gg.f
aFG.wxXCkey=3
eHG(bIG,bIG,aFG,gg)
gg.f=cur_globalf
}
else _w(tGG,x[0],1,1378)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,22,e,s,gg)){c0F.wxVkey=1
var oJG=_v()
_(c0F,oJG)
var xKG=_oz(z,24,e,s,gg)
var oLG=_gd(x[0],xKG,e_,d_)
if(oLG){
var fMG=_1z(z,23,e,s,gg) || {}
var cur_globalf=gg.f
oJG.wxXCkey=3
oLG(fMG,fMG,oJG,gg)
gg.f=cur_globalf
}
else _w(xKG,x[0],1,1499)
}
c0F.wxXCkey=1
_(o8F,f9F)
var cNG=_n('view')
_rz(z,cNG,'class',25,e,s,gg)
var hOG=_v()
_(cNG,hOG)
var oPG=_oz(z,27,e,s,gg)
var cQG=_gd(x[0],oPG,e_,d_)
if(cQG){
var oRG=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
hOG.wxXCkey=3
cQG(oRG,oRG,hOG,gg)
gg.f=cur_globalf
}
else _w(oPG,x[0],1,1712)
var lSG=_v()
_(cNG,lSG)
var aTG=_oz(z,29,e,s,gg)
var tUG=_gd(x[0],aTG,e_,d_)
if(tUG){
var eVG=_1z(z,28,e,s,gg) || {}
var cur_globalf=gg.f
lSG.wxXCkey=3
tUG(eVG,eVG,lSG,gg)
gg.f=cur_globalf
}
else _w(aTG,x[0],1,1794)
_(o8F,cNG)
_(x7F,o8F)
}
else{x7F.wxVkey=2
var bWG=_v()
_(x7F,bWG)
var oXG=_oz(z,31,e,s,gg)
var xYG=_gd(x[0],oXG,e_,d_)
if(xYG){
var oZG=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
bWG.wxXCkey=3
xYG(oZG,oZG,bWG,gg)
gg.f=cur_globalf
}
else _w(oXG,x[0],1,1937)
}
x7F.wxXCkey=1
x7F.wxXCkey=3
}
a2F.wxXCkey=1
a2F.wxXCkey=3
oZF.pop()
l1F.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/help-modal/style-2/index.wxml'] = [$gwx15_XC_15, './sub-tile/common/components/help-modal/style-2/index.wxml'];else __wxAppCode__['sub-tile/common/components/help-modal/style-2/index.wxml'] = $gwx15_XC_15( './sub-tile/common/components/help-modal/style-2/index.wxml' );
	;__wxRoute = "sub-tile/common/components/help-modal/style-2/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/help-modal/style-2/index.js";define("sub-tile/common/components/help-modal/style-2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,r=e(require("../../../../../utils/mix.js")),i=e(require("../../../../../pages/component_base_mix.js")),s={behaviors:[require("../common/behavior.js")],properties:{},data:{},methods:{}};require("../../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,r.default)(s,i.default));
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/help-modal/style-2/index.js'});require("sub-tile/common/components/help-modal/style-2/index.js");$gwx15_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_16 || [];
function gz$gwx15_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_16=true;
var x=['./sub-tile/common/components/login-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_16_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/login-modal/index.wxml'] = [$gwx15_XC_16, './sub-tile/common/components/login-modal/index.wxml'];else __wxAppCode__['sub-tile/common/components/login-modal/index.wxml'] = $gwx15_XC_16( './sub-tile/common/components/login-modal/index.wxml' );
	;__wxRoute = "sub-tile/common/components/login-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/login-modal/index.js";define("sub-tile/common/components/login-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../adapter/index.js");require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{tileProps:{type:Object,default:{}},tileData:{type:Object,default:{}}},data:{ruleShow:!1},ready:function(){this.triggerEvent("message",{type:"loginToast",payload:{loginToast:this.data.tileProps.loginToast}})},methods:{openLogin:function(){(0,e.Login)({afterLoginAction:"activity-page-refresh"})}}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/login-modal/index.js'});require("sub-tile/common/components/login-modal/index.js");$gwx15_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_17 || [];
function gz$gwx15_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'nearPoiModalShown']],[[7],[3,'isFirstLoading']]])
Z([1,true])
Z([3,'notice-wrapper'])
Z([a,[3,'poi-content-layer '],[[7],[3,'nearByAnimation']]])
Z([a,[3,' '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]],[1,'flex:1'],[1,'']]])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'getNearPoi'])
Z([3,'poi-content'])
Z([3,'friendNearPoi'])
Z([[7],[3,'addressName']])
Z([3,'modalClose'])
Z([3,'triggerEventLx'])
Z([3,'loc'])
Z([[7],[3,'list']])
Z([[7],[3,'title']])
Z([3,'tileActivityContainerOnMessage'])
Z([3,'long'])
Z([3,'查看更多活动'])
Z([3,'list'])
Z([3,'center'])
Z([[4],[[5],[1,'抱歉，附近可用商品被抢光了']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_17=true;
var x=['./sub-tile/common/components/near-poi-list-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_17_1()
var h3G=_v()
_(r,h3G)
if(_oz(z,0,e,s,gg)){h3G.wxVkey=1
var o4G=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var c5G=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var o6G=_v()
_(c5G,o6G)
if(_oz(z,5,e,s,gg)){o6G.wxVkey=1
var l7G=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',6,'class',1],[],e,s,gg)
var a8G=_mz(z,'recomend-product',['activityType',8,'addressName',1,'bind:closePoi',2,'bind:lx',3,'headerStyle',4,'recomendProducts',5,'title',6],[],e,s,gg)
_(l7G,a8G)
_(o6G,l7G)
}
else{o6G.wxVkey=2
var t9G=_mz(z,'default-card',['bind:message',15,'btnMode',1,'btnText',2,'clickMode',3,'picMode',4,'texts',5],[],e,s,gg)
_(o6G,t9G)
}
o6G.wxXCkey=1
o6G.wxXCkey=3
o6G.wxXCkey=3
_(o4G,c5G)
_(h3G,o4G)
}
h3G.wxXCkey=1
h3G.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/near-poi-list-modal/index.wxml'] = [$gwx15_XC_17, './sub-tile/common/components/near-poi-list-modal/index.wxml'];else __wxAppCode__['sub-tile/common/components/near-poi-list-modal/index.wxml'] = $gwx15_XC_17( './sub-tile/common/components/near-poi-list-modal/index.wxml' );
	;__wxRoute = "sub-tile/common/components/near-poi-list-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/near-poi-list-modal/index.js";define("sub-tile/common/components/near-poi-list-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/typeof"),i=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),s=e(require("../../../../utils/business/errorInfoReport.js")),o=e(require("../../js/get-nearby-poi-list.js"));require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({activityUuid:"",lxData:null,properties:{addressName:{type:String,value:""},nearPoiModalShown:{type:Boolean},activityType:{type:String,value:""}},data:{isFirstLoading:!1,title:"",pageLoading:{show:!0},page:{pageSize:10,nextPage:0},nearByAnimation:"",list:[]},pageLifetimes:{},methods:{modalClose:function(){var e=this;this.setData({nearByAnimation:"openCouponAnimationClass",isFirstLoading:!1,title:"",pageLoading:{show:!0},page:{pageSize:10,nextPage:0},list:[]},(function(){setTimeout((function(){e.setData({nearPoiModalShown:!1,nearByAnimation:""})}),200)})),this.activityUuid="",this.lxData=null},getNearPoi:function(e,t){var l=this;return n(i().mark((function n(){var u,p,c,g,d,v,y,h,m;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(l.activityUuid=l.activityUuid||e,l.lxData=l.lxData||t,u=l.properties||{},p=u.activityType,c=l.data.page,g=c.nextPage,d=c.pageSize,null!==g&&!l.data.loading){i.next=6;break}return i.abrupt("return");case 6:return i.prev=6,l.setData({loading:!0}),0===g&&wx.showLoading({title:"加载中..."}),i.next=11,(0,o.default)({activityUuid:l.activityUuid,activityType:p,nextPage:g,pageSize:d||10});case 11:v=i.sent,y=v.title,h=v.poiList,m=v.pagination,l.setData({isFirstLoading:!0,title:y||"适用商家",list:[].concat(r(l.data.list),r(h)),page:a({},m)},(function(){l.data.list&&s.default.raptorSetMetric("SGNeraPoiActRenderedSUccess",1,{activityUuid:l.activityUuid,activityType:p})})),i.next=21;break;case 18:i.prev=18,i.t0=i.catch(6),console.log(i.t0);case 21:return i.prev=21,wx.hideLoading(),l.setData({loading:!1}),i.finish(21);case 25:case"end":return i.stop()}}),n,null,[[6,18,21,25]])})))()},tileActivityContainerOnMessage:function(e){var t=e.type,i=e.detail;this.triggerEvent(t,i)},triggerEventLx:function(e){var i=e.detail;"object"===t(i)&&null!==i&&(i.custom=a(a({},i.valLab),this.lxData),this.triggerEvent("lx",i))}}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/near-poi-list-modal/index.js'});require("sub-tile/common/components/near-poi-list-modal/index.js");$gwx15_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_18 || [];
function gz$gwx15_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'==='],[[7],[3,'headerStyle']],[1,'default']])
Z([3,'onClickPoiItem'])
Z([3,'onPoiListItemShow'])
Z([3,'onProductItemClick'])
Z([3,'onProductItemShow'])
Z([1,true])
Z([[7],[3,'recomendProducts']])
Z([[7],[3,'poiListHasUpdate']])
Z([3,'help-friend'])
Z([[7],[3,'cartKeys']])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_18=true;
var x=['./sub-tile/common/components/recomend-product/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_18_1()
var bAH=_n('view')
_rz(z,bAH,'class',0,e,s,gg)
var oBH=_v()
_(bAH,oBH)
if(_oz(z,1,e,s,gg)){oBH.wxVkey=1
}
var xCH=_mz(z,'poi-list',['bind:onClickPoiItem',2,'bind:onPoiListItemShow',1,'bind:onProductItemClick',2,'bind:onProductItemShow',3,'navUseScheme',4,'poiList',5,'poiListHasUpdate',6,'poiSence',7,'selectedGoods',8,'useDynamicTag',9],[],e,s,gg)
_(bAH,xCH)
oBH.wxXCkey=1
_(r,bAH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/recomend-product/index.wxml'] = [$gwx15_XC_18, './sub-tile/common/components/recomend-product/index.wxml'];else __wxAppCode__['sub-tile/common/components/recomend-product/index.wxml'] = $gwx15_XC_18( './sub-tile/common/components/recomend-product/index.wxml' );
	;__wxRoute = "sub-tile/common/components/recomend-product/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/recomend-product/index.js";define("sub-tile/common/components/recomend-product/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=i(require("../../../../components/cart/cart-manager/index.js")),e=i(require("../../../../utils/get-poi-id.js"));require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{recomendProducts:{type:Array,value:[]},headerStyle:{type:String,value:""},addressName:{type:String,value:""},activityType:{type:String,value:""},title:{type:String,value:""}},data:{poiList:[]},pageLifetimes:{show:function(){if(t.default&&t.default.carts){var i={};Object.keys(t.default.carts).forEach((function(e){var a=t.default.getCartById(e);a&&(i[e]=a.foodCount)})),this.setData({cartKeys:i})}}},methods:{getPoiLxData:function(i){var t=i.detail.target.dataset,a=t.index,r=t.poi,d=r.id,s=r.poi_id_str;return{valLab:{poi_index:a,poi_id:(0,e.default)(d,s)}}},getSpuLxData:function(i){var t=i.detail.target.dataset,a=t.index,r=t.skuid,d=t.spuid,s=t.poi,n=s.id,o=s.poi_id_str;return{valLab:{index:a,sku_id:r,spu_id:d,poi_id:(0,e.default)(n,o)}}},getClickLxData:function(i){var t=i.detail.currentTarget.dataset,a=t.index,r=t.skuid,d=t.spuid,s=t.poi,n=s.id,o=s.poi_id_str;return{valLab:{index:a,sku_id:r,spu_id:d,poi_id:(0,e.default)(n,o)}}},onClickPoiItem:function(i){var t=this.getPoiLxData(i);t.type="click","friendNearPoi"===this.data.activityType&&(t.bid="b_waimai_3vm20feo_mc"),"friendAssistance"===this.data.activityType&&(t.bid="b_waimai_04jx03qr_mc"),this.triggerEvent("lx",t),this.triggerEvent("closePoi")},onPoiListItemShow:function(i){var t=this.getPoiLxData(i);t.type="view","friendNearPoi"===this.data.activityType&&(t.bid="b_waimai_3vm20feo_mv"),"friendAssistance"===this.data.activityType&&(t.bid="b_waimai_04jx03qr_mv"),this.triggerEvent("lx",t)},onProductItemClick:function(i){var t=this.getClickLxData(i);t.type="click","friendNearPoi"===this.data.activityType&&(t.bid="b_waimai_ptm7hseo_mc"),"friendAssistance"===this.data.activityType&&(t.bid="b_waimai_4jioiyfc_mc"),this.triggerEvent("lx",t),this.triggerEvent("closePoi")},onProductItemShow:function(i){var t=this.getSpuLxData(i);t.type="view","friendNearPoi"===this.data.activityType&&(t.bid="b_waimai_ptm7hseo_mv"),"friendAssistance"===this.data.activityType&&(t.bid="b_waimai_4jioiyfc_mv"),this.triggerEvent("lx",t)}}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/recomend-product/index.js'});require("sub-tile/common/components/recomend-product/index.js");$gwx15_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_19 || [];
function gz$gwx15_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeRuleDialog'])
Z([[7],[3,'ruleShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_19=true;
var x=['./sub-tile/common/components/rule-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_19_1()
var fEH=_mz(z,'common-dialog',['bind:closeDialog',0,'show',1],[],e,s,gg)
_(r,fEH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/rule-dialog/index.wxml'] = [$gwx15_XC_19, './sub-tile/common/components/rule-dialog/index.wxml'];else __wxAppCode__['sub-tile/common/components/rule-dialog/index.wxml'] = $gwx15_XC_19( './sub-tile/common/components/rule-dialog/index.wxml' );
	;__wxRoute = "sub-tile/common/components/rule-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/rule-dialog/index.js";define("sub-tile/common/components/rule-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../utils/throttle.js"));require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{tileProps:{type:Object,default:{}},tileData:{type:Object,default:{}}},data:{ruleShow:!1},attached:function(){this.triggerEvent("lx",{type:"view",bid:"b_waimai_g0ye5zuf_mv"})},methods:{openRuleDialog:(0,e.default)((function(){this.triggerEvent("lx",{type:"click",bid:"b_waimai_g0ye5zuf_mc"}),this.setData({ruleShow:!0})}),500),closeRuleDialog:function(){this.setData({ruleShow:!1})}}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/rule-dialog/index.js'});require("sub-tile/common/components/rule-dialog/index.js");$gwx15_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_20 || [];
function gz$gwx15_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[6],[[7],[3,'tileData']],[3,'list']],[[4],[[5]]]])
Z([3,'*this'])
Z([[7],[3,'activityType']])
Z([3,'tileActivityContainerOnLXEvent'])
Z([3,'tileActivityContainerOnMessage'])
Z([a,[3,'team-item-'],[[7],[3,'index']]])
Z([[7],[3,'item']])
Z(z[5][2])
Z([[7],[3,'userGroup']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_20=true;
var x=['./sub-tile/common/components/team-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_20_1()
var hGH=_v()
_(r,hGH)
var oHH=function(oJH,cIH,lKH,gg){
var tMH=_mz(z,'team-coupon-card',['activityType',2,'bind:lx',1,'bind:message',2,'class',3,'coupon',4,'index',5,'userGroup',6],[],oJH,cIH,gg)
_(lKH,tMH)
return lKH
}
hGH.wxXCkey=4
_2z(z,0,oHH,e,s,gg,hGH,'item','index','*this')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/team-banner/index.wxml'] = [$gwx15_XC_20, './sub-tile/common/components/team-banner/index.wxml'];else __wxAppCode__['sub-tile/common/components/team-banner/index.wxml'] = $gwx15_XC_20( './sub-tile/common/components/team-banner/index.wxml' );
	;__wxRoute = "sub-tile/common/components/team-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/team-banner/index.js";define("sub-tile/common/components/team-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{tileProps:{type:Object},tileData:{type:Object},userGroup:{type:Object},activityType:{type:String,value:""}},observers:{tileData:function(t){var e=this,i=(t||{}).list;i&&i.length&&(this.obMap||(this.obMap=new Map),i.forEach((function(t,i){var n=".team-item-".concat(i);if(!e.obMap.has(n)){var o=e.createIntersectionObserver();o.relativeToViewport().observe(n,(function(n){n.intersectionRatio>0&&(e.itemViewReport(t,i),o.disconnect())})),e.obMap.set(n,o)}})))}},methods:{itemViewReport:function(t,e){var i=t.activityUuid,n=t.channelURLKey,o=t.id;this.triggerEvent("lx",{type:"view",bid:"b_waimai_8p8cxg2p_mv",custom:{task_id:o||-999,progress_state:"Ongoing",list_goods_position:e+1,page_index:0,activity_id:i||"",coupon_id:n||""}})},tileActivityContainerOnLXEvent:function(t){var e=t.type,i=t.detail;this.triggerEvent(e,i)},tileActivityContainerOnMessage:function(t){var e=t.type,i=t.detail;this.triggerEvent(e,i)}}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/team-banner/index.js'});require("sub-tile/common/components/team-banner/index.js");$gwx15_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_21 || [];
function gz$gwx15_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCardClick'])
Z([3,'panel'])
Z([3,'content'])
Z([[6],[[7],[3,'coupon']],[3,'skuDiscountCouponUpperBound']])
Z([3,'right'])
Z([3,'envelope'])
Z([3,'title-panel'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'userGroup']],[3,'coupon_list_style_group']],[1,'group_A_control']],[[2,'!=='],[[6],[[7],[3,'coupon']],[3,'couponType']],[1,'money']]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'userGroup']],[3,'coupon_list_style_group']],[1,'group_A1']],[[2,'==='],[[6],[[7],[3,'userGroup']],[3,'coupon_list_style_group']],[1,'group_A2']]])
Z([[6],[[7],[3,'coupon']],[3,'members']])
Z([3,'*this'])
Z([[6],[[7],[3,'item']],[3,'avatar']])
Z([[6],[[7],[3,'coupon']],[3,'expireTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_21=true;
var x=['./sub-tile/common/components/team-coupon-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_21_1()
var bOH=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oPH=_n('view')
_rz(z,oPH,'class',2,e,s,gg)
var xQH=_v()
_(oPH,xQH)
if(_oz(z,3,e,s,gg)){xQH.wxVkey=1
}
var oRH=_n('view')
_rz(z,oRH,'class',4,e,s,gg)
var fSH=_n('view')
_rz(z,fSH,'class',5,e,s,gg)
var cTH=_n('view')
_rz(z,cTH,'class',6,e,s,gg)
var hUH=_v()
_(cTH,hUH)
if(_oz(z,7,e,s,gg)){hUH.wxVkey=1
}
var oVH=_v()
_(cTH,oVH)
if(_oz(z,8,e,s,gg)){oVH.wxVkey=1
}
hUH.wxXCkey=1
oVH.wxXCkey=1
_(fSH,cTH)
var cWH=_v()
_(fSH,cWH)
var oXH=function(aZH,lYH,t1H,gg){
var b3H=_n('avatar')
_rz(z,b3H,'src',11,aZH,lYH,gg)
_(t1H,b3H)
return t1H
}
cWH.wxXCkey=4
_2z(z,9,oXH,e,s,gg,cWH,'item','index','*this')
_(oRH,fSH)
var o4H=_n('countdown')
_rz(z,o4H,'expireTime',12,e,s,gg)
_(oRH,o4H)
_(oPH,oRH)
xQH.wxXCkey=1
_(bOH,oPH)
_(r,bOH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/team-coupon-card/index.wxml'] = [$gwx15_XC_21, './sub-tile/common/components/team-coupon-card/index.wxml'];else __wxAppCode__['sub-tile/common/components/team-coupon-card/index.wxml'] = $gwx15_XC_21( './sub-tile/common/components/team-coupon-card/index.wxml' );
	;__wxRoute = "sub-tile/common/components/team-coupon-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/team-coupon-card/index.js";define("sub-tile/common/components/team-coupon-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/objectSpread2"),i=e(require("../../../../utils/throttle.js"));require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{coupon:{type:Object},index:{type:Number},userGroup:{type:Object},activityType:{type:String,value:""}},data:{shareOptions:null},observers:{coupon:function(e){e&&this.setData({shareOptions:{teamId:e.id,activityUuid:e.activityUuid,activityType:"friendAssistance",shareImg:e.share&&e.share.shareImg,shareText:e.share&&e.share.shareText}})}},methods:{onCardClick:(0,i.default)((function(){var e=this.properties.coupon||{},t=e.activityUuid,i=void 0===t?"":t,a=e.id,r=void 0===a?"":a;this.triggerEvent("message",{type:"jumpPage",payload:{routeOptions:{activityUuid:i,teamId:r,activityType:"friendAssistance"}}}),this.triggerEvent("lx",{type:"click",bid:"b_waimai_8p8cxg2p_mc",custom:this.getLxCommonLab()})}),500),jumpNearPoiPage:(0,i.default)((function(){var e=(this.properties.coupon||{}).activityUuid,t=void 0===e?"":e;this.triggerEvent("message",{type:"jumpPage",payload:{routeOptions:{activityUuid:t,activityType:"friendNearPoi"}}}),this.triggerEvent("lx",{type:"click",bid:"b_waimai_iwpr14a0_mc",custom:this.getLxCommonLab()})}),500),openNearPoiModal:(0,i.default)((function(){this.triggerEvent("message",{type:"openNearPoiModal",payload:t({},this.getLxCommonLab())})}),500),onBtnClick:function(e){var i=this.properties.coupon||{},a=i.activityUuid,r=i.id,s=e.currentTarget.dataset.btnType;this.triggerEvent("message",{type:"subscribeAuth",payload:{teamId:r,activityUuid:a}}),this.triggerEvent("lx",{type:"click",bid:"b_waimai_9uhzylxn_mc",custom:t({btn_type:s},this.getLxCommonLab())})},getLxCommonLab:function(){var e=this.properties.coupon||{},t=e.activityUuid,i=e.channelURLKey;return{task_id:e.id||-999,progress_state:"Ongoing",list_goods_position:this.properties.index+1,page_index:0,activity_user_type:"owner",activity_id:t||"",coupon_id:i||-999}}}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/team-coupon-card/index.js'});require("sub-tile/common/components/team-coupon-card/index.js");$gwx15_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_22 || [];
function gz$gwx15_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'tileList']])
Z(z[0])
Z([[7],[3,'activityType']])
Z([[7],[3,'bannerLength']])
Z([3,'tileActivityContainerOnLXEvent'])
Z([3,'tileActivityContainerOnMessage'])
Z([[7],[3,'couponOrMoneyBannerLength']])
Z([[7],[3,'index']])
Z(z[9])
Z([[7],[3,'item']])
Z([[7],[3,'listType']])
Z(z[9])
Z([[7],[3,'userGroup']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_22=true;
var x=['./sub-tile/common/components/tile-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_22_1()
var o6H=_v()
_(r,o6H)
var f7H=function(h9H,c8H,o0H,gg){
var oBI=_mz(z,'customItem',['activityType',4,'bannerLength',1,'bind:lx',2,'bind:message',3,'couponOrMoneyBannerLength',4,'index',5,'innerIndex',6,'item',7,'listType',8,'screenListIndex',9,'userGroup',10],[],h9H,c8H,gg)
_(o0H,oBI)
return o0H
}
o6H.wxXCkey=4
_2z(z,2,f7H,e,s,gg,o6H,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/tile-list/index.wxml'] = [$gwx15_XC_22, './sub-tile/common/components/tile-list/index.wxml'];else __wxAppCode__['sub-tile/common/components/tile-list/index.wxml'] = $gwx15_XC_22( './sub-tile/common/components/tile-list/index.wxml' );
	;__wxRoute = "sub-tile/common/components/tile-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/tile-list/index.js";define("sub-tile/common/components/tile-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{tileList:{type:Array,value:[]},listType:{type:String},bannerLength:{type:Number},couponOrMoneyBannerLength:{type:Number},userGroup:{type:Object,value:{}},activityType:{type:String,value:""}},data:{},attached:function(){},methods:{tileActivityContainerOnMessage:function(e){var t=e.type,n=e.detail;this.triggerEvent(t,n)},tileActivityContainerOnLXEvent:function(e){var t=e.type,n=e.detail;this.triggerEvent(t,n)}},detached:function(){}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/tile-list/index.js'});require("sub-tile/common/components/tile-list/index.js");$gwx15_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_23 || [];
function gz$gwx15_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'pageLoading']]])
Z([3,'page-loading'])
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'page-container fst-root'])
Z([a,[3,'background:'],[[2,'||'],[[2,'||'],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'pageBg']],[3,'endColor']],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'pageBg']],[3,'backgroundColor']]],[1,'']]])
Z([a,[3,'padding-bottom:100rpx;min-height:100vh;'],[[6],[[7],[3,'tileActivityContainer']],[3,'backgroundStyle']]])
Z([[6],[[6],[[7],[3,'tileActivityContainer']],[3,'customTitleBar']],[3,'height']])
Z([3,'tileActivityContainerOnLXEvent'])
Z([3,'tileActivityContainerOnMessage'])
Z([3,'tileActivityContainer'])
Z([[6],[[7],[3,'tileActivityContainer']],[3,'$loading']])
Z([[6],[[7],[3,'tileActivityContainer']],[3,'$modules']])
Z([[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']])
Z(z[9])
Z([1,true])
Z([[2,'?:'],[[6],[[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYNAV']]],[3,'props_data']],[3,'navVisible']],[1,'navVisible-wrap'],[1,'normal-wrap']])
Z([[7],[3,'ACTIVITYNAV']])
Z([[2,'?:'],[[2,'||'],[[7],[3,'navVisible']],[[2,'!'],[[6],[[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYNAV']]],[3,'props_data']],[3,'navVisible']]]],[1,''],[1,'https://p0.meituan.net/travelcube/5884f0193a95c06964403b5dbd18f756973.png']])
Z([3,'landing-nav'])
Z([[6],[[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYNAV']]],[3,'props_data']],[3,'middleIcon']])
Z([a,[3,'height:'],[[6],[[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYNAV']]],[3,'props_data']],[3,'middleIconHeight']],[3,'rpx;width:'],[[6],[[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYNAV']]],[3,'props_data']],[3,'middleIconWidth']],[3,'rpx;']])
Z([a,[3,'transition: all .2s ease-out;'],[[2,'?:'],[[2,'||'],[[7],[3,'navVisible']],[[2,'!'],[[6],[[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYNAV']]],[3,'props_data']],[3,'navVisible']]]],[1,'background:#FFF'],[1,'background:transparent']]])
Z([[7],[3,'navVisible']])
Z([3,'true'])
Z([[2,'!'],[[2,'||'],[[7],[3,'navVisible']],[[2,'!'],[[6],[[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITYNAV']]],[3,'props_data']],[3,'navVisible']]]]])
Z(z[23])
Z([[7],[3,'title']])
Z([3,'middle'])
Z([3,'font-weight: 400;font-size: 32rpx;'])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'tileActivityContainer']],[3,'pageBg']],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'pageBg']],[3,'headerImgUrl']]],[[7],[3,'defaultHeaderImgUrl']]])
Z([3,'onBannerClick'])
Z([3,'headImgContainer'])
Z([3,'page-bg-img'])
Z([[2,'==='],[[6],[[7],[3,'tileActivityContainer']],[3,'$loading']],[1,false]])
Z([3,'onBannerShow'])
Z(z[14])
Z([[7],[3,'showHeaderGifImage']])
Z([[7],[3,'ACTIVITYLIST']])
Z([[7],[3,'listLayOut']])
Z([[2,'==='],[[7],[3,'activityType']],[1,'friendNearPoi']])
Z([[7],[3,'addressName']])
Z([[2,'||'],[[2,'==='],[[7],[3,'listType']],[1,'sg_tile_act_near_poi']],[[2,'==='],[[7],[3,'listType']],[1,'sg_tile_act_poi_list']]])
Z([[2,'>'],[[6],[[7],[3,'recomendProducts']],[3,'length']],[1,0]])
Z([[7],[3,'activityType']])
Z(z[40])
Z(z[7])
Z([[2,'?:'],[[2,'==='],[[7],[3,'activityType']],[1,'friendAssistance']],[1,'default'],[1,'loc']])
Z([3,'act_near_poi'])
Z([[7],[3,'recomendProducts']])
Z([[7],[3,'recomendTitle']])
Z([[2,'&&'],[[6],[[7],[3,'tileList']],[3,'length']],[[2,'!'],[[6],[[7],[3,'tileActivityContainer']],[3,'showLoginModule']]]])
Z(z[43])
Z([[6],[[7],[3,'tileActivityContainer']],[3,'couponOrMoneyType']])
Z([[6],[[7],[3,'tileActivityContainer']],[3,'isNotEmpty']])
Z([[6],[[7],[3,'tileActivityContainer']],[3,'listProps']])
Z([[6],[[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITY_TEAM_BANNER']]],[3,'data']],[3,'list']])
Z(z[43])
Z([[2,'||'],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'ACTIVITY_TEAM_BANNER']]],[3,'data']],[3,'list']],[3,'length']],[1,0]])
Z(z[7])
Z(z[8])
Z([[2,'||'],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tileActivityContainer']],[3,'$modulesData']],[[7],[3,'COUPON_OR_RED_PACKET_BANNER']]],[3,'data']],[3,'list']],[3,'length']],[1,0]])
Z(z[54])
Z([[7],[3,'listType']])
Z([[7],[3,'tileList']])
Z([[6],[[7],[3,'tileActivityContainer']],[3,'user_group']])
Z([[6],[[7],[3,'tileActivityContainer']],[3,'hasList']])
Z([[6],[[7],[3,'tileActivityContainer']],[3,'$listLoading']])
Z([[6],[[7],[3,'tileActivityContainer']],[3,'$isTabChange']])
Z([[2,'==='],[[7],[3,'activityType']],[1,'friendHistory']])
Z(z[53])
Z([[2,'&&'],[[6],[[7],[3,'tileActivityContainer']],[3,'isNotEmpty']],[[2,'!'],[[6],[[7],[3,'tileActivityContainer']],[3,'nextPage']]]])
Z([3,'transparent'])
Z([3,'onGetLocation'])
Z([3,'onGetLocationFail'])
Z(z[14])
Z([1,'https://p0.meituan.net/waimaiwxapp/1c58e66372c84f52d631091aafe70196777.png'])
Z(z[40])
Z([[7],[3,'locTextTip']])
Z([[7],[3,'locationInit']])
Z([3,'main,sub_meituan,sub_waimai'])
Z([3,'dj-f0523221169493bb'])
Z([[2,'!'],[[2,'&&'],[[7],[3,'showNoLoc']],[[2,'&&'],[[2,'!=='],[[7],[3,'activityType']],[1,'friendAssistanceList']],[[2,'!=='],[[7],[3,'activityType']],[1,'friendAssistance']]]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showCouponDialog']],[[7],[3,'pageLoading']]],[[2,'!'],[[6],[[7],[3,'pageLoading']],[3,'show']]]])
Z([[7],[3,'activityUuid']])
Z([[7],[3,'bigSaleCountdownEndTime']])
Z([3,'onCouponDialogClose'])
Z(z[7])
Z(z[8])
Z([[7],[3,'teamId']])
Z([[7],[3,'dialogType']])
Z(z[43])
Z(z[40])
Z(z[7])
Z(z[8])
Z([3,'near-poi-list-modal'])
Z([[7],[3,'nearPoiModalShown']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_23=true;
var x=['./sub-tile/tile-activity/index.wxml','../../components/page-loading/index.wxml','../../pages/base-template.wxml','../common/tpl/friend-assistance.wxml','../common/tpl/friend-assistance-list.wxml','../common/tpl/abnormal-banner.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_23_1()
var aDI=e_[x[0]].i
var tEI=e_[x[0]].j
_ai(aDI,x[1],e_,x[0],1,1)
_ic(x[2],e_,x[0],e,s,r,gg);
var bGI=_v()
_(r,bGI)
var oHI=_oz(z,1,e,s,gg)
var xII=_gd(x[0],oHI,e_,d_)
if(xII){
var oJI=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
bGI.wxXCkey=3
xII(oJI,oJI,bGI,gg)
gg.f=cur_globalf
}
else _w(oHI,x[0],1,116)
var fKI=_mz(z,'view',['capture-bind:touchstart',2,'class',1,'style',2],[],e,s,gg)
var cLI=_n('view')
_rz(z,cLI,'style',5,e,s,gg)
var oNI=_mz(z,'tile-container',['baseTop',6,'bind:lx',1,'bind:message',2,'id',3,'loading',4,'modules',5,'modulesData',6,'name',7,'useSticky',8],[],e,s,gg)
var cOI=e_[x[0]].j
var lQI=_mz(z,'view',['class',15,'slot',1],[],e,s,gg)
var aRI=_mz(z,'nav-bar',['backIcon',17,'class',1,'middleIcon',2,'middleIconStyle',3,'navStyle',4,'navVisible',5,'showBack',6,'showMiddleIcon',7,'showShare',8,'title',9,'titlePlace',10,'titleStyle',11],[],e,s,gg)
_(lQI,aRI)
_(oNI,lQI)
var oPI=_v()
_(oNI,oPI)
if(_oz(z,29,e,s,gg)){oPI.wxVkey=1
var tSI=_mz(z,'view',['bindtap',30,'class',1,'slot',2],[],e,s,gg)
var eTI=_v()
_(tSI,eTI)
if(_oz(z,33,e,s,gg)){eTI.wxVkey=1
var bUI=_mz(z,'lx-expose',['bind:moduleOnShow',34,'needTrigger',1],[],e,s,gg)
var oVI=_v()
_(bUI,oVI)
if(_oz(z,36,e,s,gg)){oVI.wxVkey=1
}
oVI.wxXCkey=1
_(eTI,bUI)
}
eTI.wxXCkey=1
eTI.wxXCkey=3
_(oPI,tSI)
}
_ic(x[3],e_,x[0],e,s,oNI,gg);
_ic(x[4],e_,x[0],e,s,oNI,gg);
var xWI=_mz(z,'view',['slot',37,'style',1],[],e,s,gg)
var oXI=e_[x[0]].j
var fYI=_v()
_(xWI,fYI)
if(_oz(z,39,e,s,gg)){fYI.wxVkey=1
var o2I=_v()
_(fYI,o2I)
if(_oz(z,40,e,s,gg)){o2I.wxVkey=1
}
o2I.wxXCkey=1
}
var cZI=_v()
_(xWI,cZI)
if(_oz(z,41,e,s,gg)){cZI.wxVkey=1
var c3I=_v()
_(cZI,c3I)
if(_oz(z,42,e,s,gg)){c3I.wxVkey=1
var o4I=_mz(z,'recomend-product',['activityType',43,'addressName',1,'bind:lx',2,'headerStyle',3,'id',4,'recomendProducts',5,'title',6],[],e,s,gg)
_(c3I,o4I)
}
c3I.wxXCkey=1
c3I.wxXCkey=3
}
var h1I=_v()
_(xWI,h1I)
if(_oz(z,50,e,s,gg)){h1I.wxVkey=1
var l5I=_mz(z,'config-list',['activityType',51,'couponOrMoneyType',1,'isNotEmpty',2,'listProps',3,'teamBannerList',4],[],e,s,gg)
var a6I=_mz(z,'tileList',['activityType',56,'bannerLength',1,'bind:lx',2,'bind:message',3,'couponOrMoneyBannerLength',4,'listProps',5,'listType',6,'tileList',7,'userGroup',8],[],e,s,gg)
_(l5I,a6I)
_(h1I,l5I)
}
_ic(x[5],e_,x[0],e,s,xWI,gg);
fYI.wxXCkey=1
cZI.wxXCkey=1
cZI.wxXCkey=3
h1I.wxXCkey=1
h1I.wxXCkey=3
oXI.pop()
_(oNI,xWI)
oPI.wxXCkey=1
oPI.wxXCkey=3
cOI.pop()
cOI.pop()
_(cLI,oNI)
var hMI=_v()
_(cLI,hMI)
if(_oz(z,65,e,s,gg)){hMI.wxVkey=1
var t7I=_n('view')
var e8I=_v()
_(t7I,e8I)
if(_oz(z,66,e,s,gg)){e8I.wxVkey=1
var b9I=_v()
_(e8I,b9I)
if(_oz(z,67,e,s,gg)){b9I.wxVkey=1
var o0I=_n('new-loading')
_(b9I,o0I)
}
else{b9I.wxVkey=2
}
b9I.wxXCkey=1
b9I.wxXCkey=3
}
else{e8I.wxVkey=2
var xAJ=_n('view')
var oBJ=_v()
_(xAJ,oBJ)
if(_oz(z,68,e,s,gg)){oBJ.wxVkey=1
var fCJ=_v()
_(oBJ,fCJ)
if(_oz(z,69,e,s,gg)){fCJ.wxVkey=1
}
fCJ.wxXCkey=1
}
else{oBJ.wxVkey=2
var cDJ=_v()
_(oBJ,cDJ)
if(_oz(z,70,e,s,gg)){cDJ.wxVkey=1
}
cDJ.wxXCkey=1
}
oBJ.wxXCkey=1
_(e8I,xAJ)
}
e8I.wxXCkey=1
e8I.wxXCkey=3
_(hMI,t7I)
}
hMI.wxXCkey=1
hMI.wxXCkey=3
_(fKI,cLI)
var hEJ=_mz(z,'location',['backgroundStyle',71,'bind:onGetLocation',1,'bind:onGetLocationFail',2,'hideLoc',3,'icon',4,'locName',5,'locTextTip',6,'locationInit',7,'packageType',8,'sceneToken',9,'shouldNotShowNoLoc',10],[],e,s,gg)
_(fKI,hEJ)
_(r,fKI)
var eFI=_v()
_(r,eFI)
if(_oz(z,82,e,s,gg)){eFI.wxVkey=1
var oFJ=_mz(z,'coupon-dialog',['activityUuid',83,'bigSaleCountdownEndTime',1,'bind:close',2,'bind:lx',3,'bind:message',4,'teamId',5,'type',6],[],e,s,gg)
_(eFI,oFJ)
}
var cGJ=_mz(z,'near-poi-list-modal',['activityType',90,'addressName',1,'bind:lx',2,'bind:message',3,'id',4,'nearPoiModalShown',5],[],e,s,gg)
_(r,cGJ)
eFI.wxXCkey=1
eFI.wxXCkey=3
aDI.pop()
tEI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/tile-activity/index.wxml'] = [$gwx15_XC_23, './sub-tile/tile-activity/index.wxml'];else __wxAppCode__['sub-tile/tile-activity/index.wxml'] = $gwx15_XC_23( './sub-tile/tile-activity/index.wxml' );
	;__wxRoute = "sub-tile/tile-activity/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/tile-activity/index.js";define("sub-tile/tile-activity/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../@babel/runtime/helpers/objectSpread2"),i=require("../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../@babel/runtime/helpers/toConsumableArray"),s=require("../../adapter/index.js"),o=require("../../utils/param.js"),r=require("../common/js/constants.js"),c=t(require("../../utils/throttle.js")),d=t(require("../../api/current-limiting-utils.js")),u=t(require("../common/js/tile-activity-container.js")),l=require("../../utils/nav.js"),h=t(require("../../utils/business/errorInfoReport.js")),p=require("../../api/analytics.js").manual_pv,g=require("../../utils/mix.js"),m=require("../../pages/base.js"),y=require("../../weapp-redux/index.js").connect,v=m({isOnLoad:0,canShowModule:{},isFirst:!0,activityUuid:"",teamId:"",locStatus:!1,source:"weixin_card",shareMsg:{shareImg:"",shareText:"",routeOptions:{}},riskQuery:{responseCode:"",requestCode:"",riskResultCode:""},data:{listType:"",addressName:"",showNoLoc:!1,dialogData:null,recomendProducts:[],recomendTitle:"",tileList:[],activityType:"",pageLoading:{show:!0},headerImgHeight:0,locTextTip:{goOpenLocAuthTip:"为了给您推荐附近的活动\n闪购需要您的地理位置"},nearPoiModalShown:!1,bigSaleCountdownEndTime:0},openNearPoiModal:function(t){h.default.raptorSetMetric("SGTileClNearByPoi",1),this.poiModal||(this.poiModal=this.selectComponent("#near-poi-list-modal")),this.setData({nearPoiModalShown:!0});var e=t.activity_id,i=t.coupon_id,a=t.progress_state,n=t.activity_user_type;this.poiModal.getNearPoi(e,{activity_id:e,coupon_id:i,progress_state:a,activity_user_type:n}),h.default.raptorSetMetric("SGTileRenderNearByPoi",1)},handleNearPoi:function(t){var e,i=this,a=t||{},s=a.poiList,o=a.isFirst,r=a.title,c=this.data.recomendProducts;o?c=s:(e=c).push.apply(e,n(s));this.setData({tileList:[],recomendProducts:c,recomendTitle:r},(function(){i.$tileActivityContainer.handleEmplist(c.length)}))},handleTileList:function(t,e){var i,a=this,s=this.data.tileList;e?s=t:(i=s).push.apply(i,n(t));this.setData({tileList:s,recomendProducts:[],recomendTitle:""},(function(){a.$tileActivityContainer.handleEmplist(s.length)}))},onPageScroll:(0,c.default)((function(t){var e=t.scrollTop>=10;try{var i=this.data.tileActivityContainer.$modulesData.sg_tile_act_nav.props_data||{},a=i.navVisible,n=i.title;a&&this.setData({navVisible:e,title:e?n:""})}catch(t){console.log(t)}}),10),setNavSize:function(){var t=wx.getSystemInfoSync(),e=t.statusBarHeight,i=t.system.indexOf("iOS")>-1?44:48;this.setData({navHeight:i||44,status:e||20})},onCouponDialogClose:function(){this.setData({showCouponDialog:!1})},showDialog:function(){var t=this.data,e=t.dialogType,i=t.activityUuid,a=t.activityType,n=t.teamId;this.setData({showCouponDialog:!1});var s=!1;"friendAssistanceList"===a&&(s=!!e),"friendAssistance"===a&&(s=!!(i&&n&&e)),this.setData({showCouponDialog:s})},getDialogType:function(t){return{friendAssistance:"teamLikeInstance",friendAssistanceList:"teamLikeHome"}[t]},pageInit:function(t){var e=t.q;if(e){var i=(0,o.getQueryString)(decodeURIComponent(e),"activityType"),a=(0,o.getQueryString)(decodeURIComponent(e),"activityUuid"),n=(0,o.getQueryString)(decodeURIComponent(e),"teamId"),s=(0,o.getQueryString)(decodeURIComponent(e),"from"),c=(0,o.getQueryString)(decodeURIComponent(e),"source"),d=(0,o.getQueryString)(decodeURIComponent(e),"g_source"),u=(0,o.getQueryString)(decodeURIComponent(e),"refer_page_id"),l=(0,o.getQueryString)(decodeURIComponent(e),"clickFrom"),h=(0,o.getQueryString)(decodeURIComponent(e),"channel_id");this.tileActConstant=(0,r.actConstant)(i),this.from=s,this.activityType=i,this.activityUuid=a,this.teamId=n,this.source=c,this.g_source=d,this.clickFrom=l,this.refer_page_id=u,this.channel_id=h}else{var p=t.activityType,g=t.activityUuid,m=t.teamId,y=t.from,v=t.source,f=t.clickFrom,_=t.refer_page_id,L=t.channel_id,T=t.g_source;this.tileActConstant=(0,r.actConstant)(p),this.from=y,this.activityType=p,this.activityUuid=g,this.teamId=m,this.source=v,this.g_source=T,this.clickFrom=f,this.refer_page_id=_,this.channel_id=L}this.pageLoadMetricsHandler&&this.pageLoadMetricsHandler.add({step:1}).end(),this.pageMetricsHandler=this.startMetricsPoint("page_load_speed_".concat(this.activityType));var C=this.tileActConstant||{},I=C.showShare,S=C.headerImgHeight,w=C.defaultHeaderImgUrl;this.setData({defaultHeaderImgUrl:w,headerImgHeight:S,teamId:this.teamId,activityType:this.activityType,activityUuid:this.activityUuid,dialogType:this.getDialogType(this.activityType)}),I||wx.hideShareMenu()},onLoad:function(t){this.loading(!1),this.setNavSize(),this.pageLoadMetricsHandler=this.startMetricsPoint("page_load_speed"),this.pageInit(t),h.default.raptorSetMetric("SGTileActivityOnLoad",1,{activityType:this.activityType,activityUuid:this.activityUuid,isOnLoad:this.isOnLoad}),this.bindOngetLocation()},onGetLocationFail:function(){this.locStatus=!1,this.pageReload({isInit:!0})},onGetLocation:function(){this.pageMetricsHandler&&this.pageMetricsHandler.add({step:1}),this.locStatus=!0,this.pageReload({isInit:!0})},onGetLocationMmp:function(t){var e=t.detail,i=e.isScuess;this.locStatus=i,this.setData({addressName:e.address}),this.pageReload({isInit:!0})},setError:function(){this.error({ok:function(){console.log("去定位")},textOK:"去定位"})},isWxMp:function(){return!0},isMmp:function(){return!1},bindOngetLocation:function(){var t=this;this.setData({locationInit:!0},(function(){t.setData({locationInit:!1})}))},onPullDownRefresh:function(){var t=this;return a(i().mark((function e(){return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.isLoading){e.next=4;break}return e.next=3,t.reloadInitData();case 3:wx.stopPullDownRefresh();case 4:case"end":return e.stop()}}),e)})))()},reloadInitData:function(){var t=this;return a(i().mark((function e(){return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t._showModalLoading(),e.next=3,t.pageReload({isInit:!0});case 3:t._hideModalLoading();case 4:case"end":return e.stop()}}),e)})))()},_showModalLoading:function(){this.loading(!0),this.isLoading=!0},_hideModalLoading:function(){this.loading(!1),wx.hideLoading(),this.isLoading=!1},initList:function(){this.$recommendList&&this.$recommendList.initData()},pageReload:function(){var t=arguments,e=this;return a(i().mark((function a(){var n,s,o,r,c;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return n=t.length>0&&void 0!==t[0]?t[0]:{},s=n.isInit,e.isFirst=!1,o=e.data.activityType,e.error(),s&&e.setData({pageLoading:{show:!0}}),e._showModalLoading(),r=e.teamId,c=e.activityUuid,e.$tileActivityContainer=e.$tileActivityContainer||new u.default(e),e.$tileActivityContainer.updateShare({routeOptions:{teamId:r,activityUuid:c,activityType:o}}),i.prev=9,"friendAssistance"===e.activityType&&e.$tileActivityContainer.loadNearPoiList(s),i.next=13,e.$tileActivityContainer.reload(s);case 13:"shareSuccess"===e.from&&s&&(e.from=null,e.toast({message:"发起成功，快去邀请好友吧~"})),"friendAssistanceList"===o&&e.showDialog(),!0===e.isfromLogin&&e.loginToast&&(e.toast({message:e.loginToast}),e.isfromLogin=!1,e.loginToast=""),i.next=22;break;case 18:i.prev=18,i.t0=i.catch(9),e._hideModalLoading(),e.setData({pageLoading:{show:!1}});case 22:return i.prev=22,e._hideModalLoading(),e.setData({pageLoading:{show:!1}}),i.finish(22);case 26:case"end":return i.stop()}}),a,null,[[9,18,22,26]])})))()},onReachBottom:function(){if(!(this.isLoading||this.data.tileActivityContainer&&!this.data.tileActivityContainer.nextPage))try{this.isLoading=!0,"friendAssistance"!==this.activityType||"sg_tile_act_near_poi"!==this.data.listType&&"sg_tile_act_poi_list"!==this.data.listType?this.$tileActivityContainer.onlyLoadList():this.$tileActivityContainer.loadNearPoiList(!1)}catch(i){var t=i.code,e=408===t?"正在登录":(0,d.default)(Number(t),"网络异常, 请重试");this.toast({message:e}),this.isLoading=!1}},onTapPage:function(t){s.Jsguard.move(t)},onTouchMovePage:function(t){s.Jsguard.touch(t)},onShow:function(){var t=this;"activity-page-refresh"===getApp().afterLoginAction?(getApp().afterLoginAction="",this.isfromLogin=!0,this.isMmp()?setTimeout((function(){t.pageReload({isInit:!0})}),50):this.pageReload({isInit:!0})):this.isFirst||(0,l.getNavGlobalData)().is_sg_mmp_back_from_address||this.onPullDownRefresh(),this.poiModal=this.selectComponent("#near-poi-list-modal");var e=(this.tileActConstant||{}).cid;e&&p({c_id:e,val_lab:{custom:{g_source:this.g_source||-999,channel_id:this.channel_id||-999}}})},getFMPKey:function(){return"fst_".concat(this.activityType)},onShareAppMessage:function(t){var i=this.shareMsg,a=i.shareText,n=i.shareImg,s=this.shareMsg.routeOptions,r=void 0===s?{}:s,c={},d=(t||{}).target,u=(void 0===d?{}:d).dataset,l=(void 0===u?{}:u).shareOptions;try{return h.default.raptorSetMetric("SGTileShareMessage",1),l?(c={teamId:l.teamId,activityUuid:l.activityUuid,activityType:l.activityType},n=l.shareImg||n,a=l.shareText||a):c=e({},r),c.channel_id=this.channel_id,c.source="weixin_card",c.g_source="sg_410",{title:a,imageUrl:n,path:"/sub-tile/tile-activity/index?".concat((0,o.setQueryStringNew)(c))}}catch(t){throw new Error(t)}},getNativeCustomComponent:function(t,e){var i=this;return new Promise((function(a){try{if(e||(e=1),e>8)return;var n=i.selectComponent(t);n?a(n):setTimeout((function(){e+=1,a(i.getNativeCustomComponent(t,e))}),200)}catch(t){console.log(t)}}))},addEventBus:function(){var t=this,e=function(){var n=a(i().mark((function a(n){return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return n&&(t.first_recommendListData=n.first_recommendListData),i.next=3,t.getNativeCustomComponent("#recommendList");case 3:t.$recommendList=i.sent,t.$recommendList&&t.$recommendList.appendData(0,t.first_recommendListData,{pageListInfo:{listType:t.data.tileActivityContainer.listType}},(function(){t.$tileActivityContainer.isEmptyListData()})),s.eventBus.off(r.EVENT.GETFIRST_RECOMMENDLIST,e);case 6:case"end":return i.stop()}}),a)})));return function(t){return n.apply(this,arguments)}}();s.eventBus.on(r.EVENT.GETFIRST_RECOMMENDLIST,e)},setTitle:function(){try{var t=this.data.tileActivityContainer.$modulesData.sg_tile_act_nav.props_data,e=t.navVisible,i=t.title;e||this.setData({title:i})}catch(t){console.log(t)}},loadingGifBgImg:function(){this.setData({showHeaderGifImage:!0})},gifHeaderBgImgReady:function(){this.setData({headerGifImageOpacity:1})},onBannerClick:(0,c.default)((function(){this.$tileActivityContainer.onBannerLx("click")}),300),onBannerShow:function(){this.$tileActivityContainer.onBannerLx("view")}});(0,s.InitPage)(g(v,y((function(t){var e=t.user.token;return{addressName:t.recipient.address,hasLogin:Boolean(e)}}),(function(){return{}}))));
},{isPage:true,isComponent:true,currentFile:'sub-tile/tile-activity/index.js'});require("sub-tile/tile-activity/index.js");