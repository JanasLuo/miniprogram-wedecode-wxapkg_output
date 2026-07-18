var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('train/components/12306/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/btn/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/common/pop-manager/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/dialog/index',{"component":true,"usingComponents":{"pop-manager":"../common/pop-manager/index","zan-button":"../btn/index"}});__wxCodeSpace__.addComponentStaticConfig('train/components/error-page/error-page',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/fill-passenger-id/fill-passenger-id',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/half-modal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/loading/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/paper-info-confirm/paper-info-confirm',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/pay-detail/pay-detail',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/slider/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/time-table/time-table',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/tips/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/index/index',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/login-12306/login-12306',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/order-view/order-view',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/qorder-view/qorder-view',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/submit/submit',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/train-list/train-list',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/train-seat/train-seat',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/voucher-info/voucher-info',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/voucher/voucher',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/wechat-withhold/wechat-withhold',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/withhold-agreement/withhold-agreement',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/buy-terms/index',{"navigationBarTitleText":"取票、退票说明","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":false,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/buy/components/passenger-selected/passenger-selected',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/buy/components/seat-opt-normal/seat-opt-normal',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/buy/components/select-seat/select-seat',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/buy/components/train-extendInfo/train-extendInfo',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/buy/components/train-head/train-head',{"component":true,"usingComponents":{"time-table":"../../../../components/time-table/time-table"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/buy/components/train-seats/train-seats',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/buy/index',{"navigationBarTitleText":"填写订单","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":false,"disableScroll":true,"usingComponents":{"zan-dialog":"../../components/dialog/index","train-seats":"./components/train-seats/train-seats","train-head":"./components/train-head/train-head","train-extendInfo":"./components/train-extendInfo/train-extendInfo","select-seat":"./components/select-seat/select-seat","pay-detail":"../../components/pay-detail/pay-detail","passenger-selected":"./components/passenger-selected/passenger-selected","submit-12306":"../../components/12306/index","seat-opt-normal":"./components/seat-opt-normal/seat-opt-normal","fill-passenger-id":"../../components/fill-passenger-id/fill-passenger-id","paper-info-confirm":"../../components/paper-info-confirm/paper-info-confirm"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/calendar/calendar',{"navigationBarTitleText":"选择日历","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":false,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/city/city',{"navigationBarTitleText":"选择城市","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F8F8F8","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/free-order-sharing/components/activity-description/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/free-order-sharing/components/operation-area/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/free-order-sharing/components/participation-guide/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/free-order-sharing/components/ticket-info/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/free-order-sharing/components/winning-list/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/free-order-sharing/index',{"navigationBarTitleText":"免单活动","navigationBarTextStyle":"white","navigationBarBackgroundColor":"#ed3251","enablePullDownRefresh":false,"usingComponents":{"ticket-info":"./components/ticket-info/index","operation-area":"./components/operation-area/index","activity-description":"./components/activity-description/index","participation-guide":"./components/participation-guide/index","winning-list":"./components/winning-list/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-index/components/item-card/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-index/components/select-station/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-index/index',{"usingComponents":{"select-station":"./components/select-station/index","item-card":"./components/item-card/index"},"navigationBarTitleText":"","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","disableScroll":true});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/bottom-warper/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/button-warper/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/candidate-warper/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/detail-modal/index',{"component":true,"usingComponents":{"preview-modal":"../preview-modal/index","table-card":"../table-card/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/order-info/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/preview-modal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/speed-warper/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/status-header/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/table-card/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/index',{"navigationBarTitleText":"抢票详情","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#ffffff","enablePullDownRefresh":true,"backgroundTextStyle":"dark","usingComponents":{"status-header":"./components/status-header/index","speed-warper":"./components/speed-warper/index","candidate-warper":"./components/candidate-warper/index","order-info":"./components/order-info/index","button-warper":"./components/button-warper/index","bottom-warper":"./components/bottom-warper/index","detail-modal":"./components/detail-modal/index","loading":"../../components/loading/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-select-seat/index',{"usingComponents":{},"navigationBarTitleText":"选择坐席","navigationBarTextStyle":"black"});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-select-train/components/train-item/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-select-train/index',{"navigationBarBackgroundColor":"#616DF2","navigationBarTextStyle":"white","navigationBarTitleText":"选择车次","enablePullDownRefresh":false,"disableScroll":true,"usingComponents":{"train-item":"./components/train-item/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/components/acceleration/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index","pack-slider":"../../../../components/slider/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/components/header/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/components/passenger-item/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/components/passenger/index',{"component":true,"usingComponents":{"passenger-item":"../passenger-item/index","half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/components/pay-way/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/components/speed-trace/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/components/submit/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/components/voucher/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/index',{"navigationBarTitleText":"订单填写","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffd420","backgroundColor":"#F4F4F4","disableScroll":true,"enablePullDownRefresh":false,"usingComponents":{"submit-header":"./components/header/index","submit-12306":"../../components/12306/index","submit-passenger":"./components/passenger/index","submit-acceleration":"./components/acceleration/index","submit-pay-way":"./components/pay-way/index","submit-btn":"./components/submit/index","submit-slider":"../../components/slider/index","submit-voucher":"./components/voucher/index","submit-speed-trace":"./components/speed-trace/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/index/index',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/license-12306/index',{"navigationBarTitleText":"账户授权协议","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/license-withhold/index',{"usingComponents":{},"navigationBarTitleText":"抢票代扣协议","navigationBarTextStyle":"black"});__wxCodeSpace__.addComponentStaticConfig('train/pages/list/components/list/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/list/components/no-data/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/list/components/screen-select/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/list/components/screen-type/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/list/components/switch-date/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/list/index',{"navigationBarTitleText":"火车票","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":true,"backgroundTextStyle":"dark","usingComponents":{"zan-dialog":"../../components/dialog/index","t-tips":"../../components/tips/index","switch-date":"./components/switch-date/index","no-data":"./components/no-data/index","list":"./components/list/index","screen-type":"./components/screen-type/index","screen-select":"./components/screen-select/index","loading":"../../components/loading/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/login-12306/index',{"navigationBarTitleText":"登录12306账号","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-list/components/order-list/order-list',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-list/index',{"navigationBarTitleText":"火车票订单","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":true,"usingComponents":{"order-list":"./components/order-list/order-list"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-view/components/order-detail-tips/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-view/components/refund-passenger/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-view/components/refund-tips/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-view/components/refund-type/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-view/components/tickets/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-view/components/tips/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-view/index',{"navigationBarTitleText":"订单详情","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":true,"usingComponents":{"tips":"./components/tips/index","tickets":"./components/tickets/index","order-detail-tips":"./components/order-detail-tips/index","refund-tips":"./components/refund-tips/index","refund-passenger":"./components/refund-passenger/index","pay-detail":"../../components/pay-detail/pay-detail","time-table":"../../components/time-table/time-table","error-page":"../../components/error-page/error-page","refund-type":"./components/refund-type/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/passenger/index',{"navigationBarTitleText":"","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":false,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/refund-terms/index',{"navigationBarTitleText":"退款列表","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":false,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/refund/index',{"navigationBarTitleText":"退款列表","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":false,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/voucher-info/index',{"usingComponents":{},"navigationBarTitleText":"如何获取抵用券","navigationBarTextStyle":"black"});__wxCodeSpace__.addComponentStaticConfig('train/pages/voucher/components/voucher/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/voucher/index',{"navigationBarTitleText":"选择抵用券","navigationBarTextStyle":"black","usingComponents":{"voucher-item":"./components/voucher/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/webview/index',{"navigationBarTitleText":"","backgroundColor":"#ffffff","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/wechat-withhold/index',{"usingComponents":{},"navigationBarTitleText":"微信授权","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffd420"});__wxCodeSpace__.addComponentStaticConfig('train/pages/yoda-middle/index',{"navigationBarTitleText":"加载中","backgroundColor":"#ffffff","usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("train/pages/passenger/index",["train/pages/passenger/notice-tips/notice-tips"]);var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx97=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97 || [];
function gz$gwx97_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_1)return __WXML_GLOBAL__.ops_cached.$gwx97_1
__WXML_GLOBAL__.ops_cached.$gwx97_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'notice-tips'])
Z([3,'noticeTipsHandler'])
Z([a,[3,'notice-tips-content '],[[2,'?:'],[[7],[3,'isShowTips']],[1,'notice-tips-content-top'],[1,'']]])
Z([3,'tips-content-title'])
Z([a,[[6],[[7],[3,'tips']],[3,'title']]])
Z([[6],[[7],[3,'tips']],[3,'content']])
Z([3,'tips-content-info'])
Z([a,[3,' '],[[6],[[7],[3,'tips']],[3,'content']],[3,' ']])
Z(z[6])
Z([3,'content'])
Z([[6],[[7],[3,'tips']],[3,'contents']])
Z([3,'unique'])
Z([a,z[7][1],[[7],[3,'content']],z[7][1]])
Z([3,'order-detail-close'])
Z([3,'https://p0.meituan.net/travelcube/aa75ebb48c34e33f94a3e006a892b815507.png@46w_46h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_1);return __WXML_GLOBAL__.ops_cached.$gwx97_1
}
__WXML_GLOBAL__.ops_set.$gwx97=z;
__WXML_GLOBAL__.ops_init.$gwx97=true;
var nv_require=function(){var nnm={"m_./train/pages/grab-submit/components/passenger/index.wxml:checkIsInclude":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./train/pages/grab-submit/components/passenger/index.wxml']={};
f_['./train/pages/grab-submit/components/passenger/index.wxml']['checkIsInclude'] =nv_require("m_./train/pages/grab-submit/components/passenger/index.wxml:checkIsInclude");
function np_0(){var nv_module={nv_exports:{}};var nv_check = (function (nv_arr,nv_item){var nv_i = 0;var nv_len = nv_arr.nv_length;for(;nv_i < nv_len;nv_i++){var nv_passenger = nv_arr[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];if (nv_passenger.nv_passenger_type === nv_item.nv_passenger_type && nv_passenger.nv_passenger_id_no === nv_item.nv_passenger_id_no && nv_passenger.nv_passenger_name === nv_item.nv_passenger_name)return(true);};return(false)});var nv_passengerCardNoFormatting = (function (nv_passenger_id_no){if (nv_passenger_id_no && nv_passenger_id_no.nv_length === 18){var nv_firstStr = nv_passenger_id_no.nv_substring(0,4);var nv_secondStr = '***********';var nv_thirdStr = nv_passenger_id_no.nv_substring(15);return(nv_firstStr + nv_secondStr + nv_thirdStr)} else {return(nv_passenger_id_no)}});nv_module.nv_exports.nv_check = nv_check;nv_module.nv_exports.nv_passengerCardNoFormatting = nv_passengerCardNoFormatting;return nv_module.nv_exports;}

var x=['./train/pages/passenger/notice-tips/notice-tips.wxml'];d_[x[0]]={}
d_[x[0]]["notice-tips"]=function(e,s,r,gg){
var z=gz$gwx97_1()
var b=x[0]+':notice-tips'
r.wxVkey=b
gg.f=$gdc(f_["./train/pages/passenger/notice-tips/notice-tips.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
var fE=_oz(z,4,e,s,gg)
_(oD,fE)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',6,e,s,gg)
var hG=_oz(z,7,e,s,gg)
_(cF,hG)
_(xC,cF)
}
else{xC.wxVkey=2
var oH=_n('view')
_rz(z,oH,'class',8,e,s,gg)
var cI=_v()
_(oH,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_n('view')
var oP=_oz(z,12,aL,lK,gg)
_(bO,oP)
_(tM,bO)
return tM
}
cI.wxXCkey=2
_2z(z,10,oJ,e,s,gg,cI,'content','index','unique')
_(xC,oH)
}
var xQ=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(oB,xQ)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx97_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx97();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/passenger/notice-tips/notice-tips.wxml'] = [$gwx97, './train/pages/passenger/notice-tips/notice-tips.wxml'];else __wxAppCode__['train/pages/passenger/notice-tips/notice-tips.wxml'] = $gwx97( './train/pages/passenger/notice-tips/notice-tips.wxml' );
	;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./train/pages/passenger/notice-tips/notice-tips.wxss'))__COMMON_STYLESHEETS__['./train/pages/passenger/notice-tips/notice-tips.wxss']=[".",[1],"notice-tips-content{background:#fff;height:100%;left:0;position:fixed;top:100%;transition:all .15s ease-in-out;width:100%;z-index:150}\n.",[1],"notice-tips-content .",[1],"tips-content-title{color:#000;font-size:",[0,34],";margin:",[0,48]," 0;text-align:center}\n.",[1],"notice-tips-content .",[1],"tips-content-info{color:#353535;font-size:",[0,30],";line-height:",[0,40],";padding:0 ",[0,32],"}\n.",[1],"notice-tips-content .",[1],"tips-content-info wx-view{margin:",[0,20]," 0}\n.",[1],"notice-tips-content .",[1],"order-detail-close{bottom:",[0,96],";display:block;height:",[0,44],";left:50%;margin-left:",[0,-22],";position:absolute;width:",[0,44],"}\n.",[1],"notice-tips-content-top{transform:translate(0,-100%)}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./train/scss/base.wxss'))__COMMON_STYLESHEETS__['./train/scss/base.wxss']=["body,body{background-color:#f4f4f4;height:100%}\nwx-button{margin:0;padding:0}\nwx-button,wx-button:after,wx-image{border:0}\nwx-image{margin:0;padding:0;vertical-align:middle}\n.",[1],"checkbox-s{background:#fff;border:",[0,1]," solid #f24e4c;border-radius:",[0,4],";box-sizing:border-box;display:inline-block;height:",[0,30],";position:relative;width:",[0,30],"}\n.",[1],"checkbox-s:after{border-bottom:",[0,1]," solid #f24e4c;border-left:",[0,1]," solid #f24e4c;content:\x22\x22;display:inline-block;height:25%;left:0;position:absolute;top:0;transform:translate(50%,95%) rotate(-45deg);width:50%}\n.",[1],"checkbox-u-s{background:#fff;border:",[0,2]," solid #ccc;border-radius:",[0,4],";height:",[0,30],";width:",[0,30],"}\n.",[1],"checkbox-s-bg,.",[1],"checkbox-u-s{box-sizing:border-box;display:inline-block;position:relative}\n.",[1],"checkbox-s-bg{background:#f24e4c;border:",[0,1]," solid #fff;border-radius:",[0,6],";height:",[0,36],";width:",[0,36],"}\n.",[1],"checkbox-s-bg:after{border-bottom:",[0,1]," solid #fff;border-left:",[0,1]," solid #fff;content:\x22\x22;display:inline-block;height:25%;left:0;position:absolute;top:0;transform:translate(50%,95%) rotate(-45deg);width:50%}\n.",[1],"checkbox-u-s-bg{background:#fff}\n.",[1],"checkbox-no-s-bg,.",[1],"checkbox-u-s-bg{border:",[0,1]," solid #ccc;border-radius:",[0,4],";box-sizing:border-box;display:inline-block;height:",[0,36],";position:relative;width:",[0,36],"}\n.",[1],"checkbox-no-s-bg{background:#ddd}\n.",[1],"list-bar{align-items:center;background:#fff;color:#888;display:flex;font-size:",[0,30],";height:",[0,88],";line-height:",[0,88],";margin:",[0,20]," 0;padding:0 ",[0,32],"}\n.",[1],"angle-right:after{border-right:",[0,2]," solid #888;border-top:",[0,2]," solid #888;content:\x22\x22;display:block;float:right;height:",[0,14],";margin-left:",[0,8],";opacity:.7;position:relative;top:",[0,36],";transform:rotate(45deg);width:",[0,14],"}\n.",[1],"action-panel-mask{background:#000;height:100%;left:0;opacity:.5;position:fixed;top:0;width:100%;z-index:104}\n.",[1],"action-panel{background:#fff;bottom:0;box-sizing:border-box;left:0;position:fixed;transition:all .25s ease-in-out;width:100%;z-index:105}\n.",[1],"action-panel__hide{transform:translate(0,100%)}\n.",[1],"action-panel-hd{color:#888;font-size:",[0,32],";height:",[0,90],";line-height:",[0,90],";position:relative;text-align:center}\n.",[1],"action-panel-right{color:#b2b2b2;font-size:",[0,30],";height:100%;position:absolute;right:0;top:0;width:",[0,120],"}\n.",[1],"action-panel-footer{box-sizing:border-box;height:",[0,136],";padding-top:",[0,30],";position:relative}\n.",[1],"action-panel-button{background-color:#f24e4c;color:#fff;font-size:",[0,36],";margin:0 ",[0,32],"}\n.",[1],"hair-border:before{border:1px solid #eee;content:\x22\x22;display:block;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:left top;width:200%}\n.",[1],"hair-top:before{top:0}\n.",[1],"hair-bottom:after,.",[1],"hair-top:before{background-color:#eee;content:\x22\x22;display:block;height:",[0,1],";left:0;position:absolute;transform:scaleY(.5);transform-origin:left bottom;width:200%}\n.",[1],"hair-bottom:after{bottom:0}\n.",[1],"tc{text-align:center}\n.",[1],"train-tag{box-sizing:border-box;color:#ff7710;display:inline-block;font-size:",[0,24],";height:",[0,36],";line-height:",[0,36],";padding:0 ",[0,10],";position:relative}\n.",[1],"train-tag::after{border:",[0,2]," solid rgba(255,119,16,.6);border-radius:",[0,8],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n@media (-webkit-min-device-pixel-ratio:1){.",[1],"train-tag::after{border-width:",[0,4],"}\n}@media (-webkit-min-device-pixel-ratio:2){.",[1],"train-tag::after{border-width:",[0,3],"}\n}@media (-webkit-min-device-pixel-ratio:3){.",[1],"train-tag::after{border-width:",[0,1],"}\n}.",[1],"breadcrumb + .",[1],"breadcrumb::before{color:#ccc;content:\x22/\x22}\n.",[1],"layout-flex{align-items:center;display:flex;flex-direction:row}\n.",[1],"layout-flex.",[1],"vertical{flex-direction:column}\n.",[1],"layout-flex.",[1],"center{justify-content:center}\n.",[1],"layout-flex-fill{flex:1}\nbody{--active-color:#ff9a14}\n.",[1],"full-page{box-sizing:border-box;display:flex;flex-direction:column;height:100%;padding-bottom:0;padding-top:constant(safe-area-inset-top);position:relative}\n.",[1],"full-page.",[1],"bg{background-color:#f5f5f5}\n.",[1],"scroll-box{flex:1;overflow-y:scroll;position:relative}\n.",[1],"scroll-box.",[1],"no-scroll{overflow:hidden}\n.",[1],"t-cell{align-items:center;background:#fff;box-sizing:border-box;display:flex;font-size:",[0,30],";height:",[0,98],";margin-top:",[0,20],";padding:0 ",[0,30],";position:relative}\n.",[1],"t-cell::before{border:",[0,1]," solid #e6e6e6;content:\x22\x22;height:200%;left:0;pointer-events:none;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n.",[1],"t-cell .",[1],"t-cell-icon{color:#999;width:",[0,62],"}\n.",[1],"t-cell .",[1],"t-cell-label{color:#999;width:",[0,160],"}\n.",[1],"t-cell .",[1],"t-cell-fill{color:#333;flex:1}\n.",[1],"t-cell.",[1],"link{padding-right:",[0,56],";position:relative}\n.",[1],"t-cell.",[1],"link::after{border-bottom:",[0,2]," solid #b2b2b2;border-right:",[0,2]," solid #b2b2b2;content:\x22\x22;display:block;height:",[0,16],";position:absolute;right:",[0,30],";top:50%;transform:translateY(-75%) rotate(-45deg);transform-origin:75% 75%;transition-duration:.3s;width:",[0,16],"}\n.",[1],"t-cell.",[1],"link-white:after{border-bottom-color:#fff;border-right-color:#fff}\n.",[1],"t-cell.",[1],"link-up:after{transform:translateY(-75%) rotate(-135deg)}\n.",[1],"t-cell.",[1],"link-down:after{transform:translateY(-75%) rotate(45deg)}\n.",[1],"t-mask{background:rgba(0,0,0,.7);bottom:0;left:0;position:fixed;right:0;top:0;transition:all .3s ease;z-index:101}\n.",[1],"t-mask.",[1],"train-fade-transition{opacity:1}\n.",[1],"t-mask.",[1],"train-fade-enter,.",[1],"t-mask.",[1],"train-fade-leave{opacity:0}\n.",[1],"t-popup-container{background-color:#fff;bottom:0;color:#333;display:flex;flex-direction:column;font-size:",[0,30],";left:0;overflow:hidden;position:fixed;right:0;z-index:102}\n.",[1],"text-overflow{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./train/scss/fonts/iconfont.wxss'))__COMMON_STYLESHEETS__['./train/scss/fonts/iconfont.wxss']=["@font-face{font-family:iconfont;font-style:normal;font-weight:400;src:url(iconfont.eot-do-not-use-local-path-./train/scss/fonts/iconfont.wxss\x261\x2671)}\n@font-face{font-display:swap;font-family:iconfont;font-style:normal;font-weight:400;src:url(\x22data:font/woff2;charset\x3dutf-8;base64,d09GMgABAAAAABYMAA0AAAAAKRAAABW0AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP0ZGVE0cGh4GVgCDIhEICr4QrkILZgABNgIkA4FIBCAFhQgHhTAb9R9FBDYOACjhc8j+PyxoIVcPV9swIlRVXVhrq77FsAYEFmPcAzr3hMs4+Ge5p5fLU44ARUf/zLczpVPEW46QZNaqZZvZEHvv5+5DSiTjoTwSJV44hMEYnKAY9CbqtExV4z78wM/t/9zdre+4VHuJGiHpwAfjEiNyxMjRMrASm9kYIH4YOl8DBvkHYtJGwgMTkWgjsXJEtdu7Zh5EQooklwSanLO9JQdkAZV8+zfj3r9bbWtTggElQ+jSMQQYwMHkfjCnJgUGkqFgKMMdj/F3YMsDSkNDSnxgf+UvtTxI+IDaDoAvAN97C6HYJE2sv7d3d9UMFnXqrUB47UsK51788W1IdhRAOeT/v05dJfeowE6mZCqptGaaum1XP6D/pMgUdFwCpSg75LioAE0lWoaMLX8nKbBKwFu3ju2wdcu2d1zJZDm5JA1UlJox8e+m5TQqdSImkNDbXhXPIiKeT3/VNp2m/n/Z1UNuKIHkHqlNVHvuTEPWJ+L5VIom1U/XkNE3SOAHX0L0tu2izWl9SIULgHzssTP6+AYJWmw3FLb03pr45B+TOX/lkWEYPBlWqToZsbQooM9k77MgSjIoKi0CgBCMoBhOkBTNsBwv6EWD0WS2WG12h9Pl9kheGQ8x2iCX7V3Mbw/j2HibNc2Xo/y1/C+IOwBufEdhTEgfTD1H5GtSltiSgayx9GEzUJbxj7SYg7WafGxv2VjuwXyCQdNxUlVSkLaDWEtdd0SccRWLJCds+OIaM4RDaeYzQG3Wfp6nTmwZRsFhJuby8SX30TGo+HJ1TD/sjZJMeznXQMc1tLVIV6OvjeW4NfzxSIBzwLXvZlKQEjnfpl7C+6/6X9Ln433qGgMsFhbi9QiJxzS9dJTyVatfq7x9NhAYV5H8b8dY1io2VzvMkSUupDlhjg1BT5VZRxY164o9wKGZ03J+9tAamNwv4eaObScmkJUHwMj0IAqbRszN8EYwKsHp0G+e2RH9bDpr9GcyROCrDaGaK3y3YA/luCcrbR9y3aZT6UHpjniv8rg/mBlW70t3yw96hqz0hDmeQamMkU9kkVmg45M4WCAfSoPRvDR8qcg+VQbO63Upv2HBWK+3Phs0LxzHl+0EqnMNuNBL43pHBwuSB1eA47Ihi7xX9VZXIu41sAFibKCj3JqyIRTAxZ1FB/FaZnxL1w3MQnZsY+2a2QhEAMNDGCJVfNw694SOq3QrDhhZjOWJrnWzUcQWgkH8PN3X2D5U2NL1AAryaxHkAJrD5uPl/OzA8CMYIM1YI+DOJbhn7gpe59v5p+oMXCHJ//YtganDUn7+1B6cPi5LIGl8SecNwnj30uAEwlgcW1jdZhlbWRAwMgQH0W+Esi9QAP/JLbqH3pLh77WVig2Qda4iiBWK9LPzFFKpJlIzh9uCM8FyfbbXGpj0l+hVW1ua4vVMhLiiYOui6qTluGcUUgnKSKXx2OYKcns1WrV+y1LHdENoKaGYSJKKcYoBbEc8jZYrfEPuOFPlGZpWKzSH64V7hs2ojtGfUscE0YQgRGxLdNoY7xrN9zoyttLyMc9sciFCe+EEDj1zFwOv82FPlWE12p+8Wu4sCwBHFvO0U2VKkKnB0vlR+wg/XWlyX/tg1aRPmsb0TgtYQVDBAABCrrRwhi+vnaWtCybJkpo51nYpQr5T4/FYQfjf+ojGi9JH4z0SzUc+0M9YJCd+Mr+g79fk/nMwD71GCXoojGDFpIQC0BM6fFfpVv55uv3X2EjnfgBgzoz6PVwGN/kngn4+3Wtce6L9tigRxQaSrVS26cka6RJlT7UcUR0ppLYTERRVu9UBxFa2MTCaQQga9alnMNmRCrEdnYTNXSbakILJgApZR0/5DYGxXi+fDZqD47jvEF5+SQi5KWii/QtvjMp7KNReHcpg6I+5TrGIE1Z7alSI+GwgKEejjgx8GjRVOX4sFTJ0sdeRvKIHXUNylYyt+LB/1yzzAzEpo7bGSXmo8mLpS3f1kxyM1F3ATiDXgPCQ7aUxznJ0AFjw2pDe3o5OIqkoFNOiunpZp4pUPAL5PjfZOtctzooPBQyywU4QNyW5glysmn8MuULREm9Sg6w5ULFyCKASVL8sFYNQuo7jSw2aznmK2/wzwXLsC036S2hKIkFtng46OtDpMxMN5J5/uMcgqWuj+YW1Go7f71uijiublFZfvSraLMV43IEmJ1bI8BHtNE10D3USzB1fMwE9LNkVWHy5Sqo5mYHQQ7KVBU5GdaE0gbD9lFqXbrFtDAXAZ8iYd9CMRBBUEcBD43+sRVU1TwZSrxyFTf4JtI+H3F6AIcEqUYjWDQxzTNqhN5S29l8xkiGRsl3bRsMVl6ppgwoZVgegnjh14oSOz8QTIBkJnRNPj0SSl5MNQheTiJ+9nNBPnpSQIVue6VL7uCklMpJZGIz7SYcmc+0jyPHp4WYIGUyCGG01VEmM8ZADOPQ3Fo6G/iR96FaNFxzIl4FhCd/ZWiUAAEHTlb3gy/gOm9D8dBuItgTbAsis/v8aW4tdjg4MTbATNCO5hmyaspfGVlI/Xfzs+C0GkTdmkBVCIWyQacCxq+6F1qR3N3J1it7K4kpjjqbXPaED6PAau3yVbq0/P9SoS2CAyF6gOTLGniq7t9rmU232dwM2MM7hZnpv/+cskwhdg+YEgGEPoxOMH3tps4AQ1Yw4hn0M4PzxjkMXnkMPGlvA8ZondCy4SrfWPk/3wmvs+Fi+ccX44xfRwnbIIA2jVi6FUBt+PdMJDtFk6UFpxRe3d8PFajOCuXXPF1UIqJgoNh/TxJuXjnoNeFWxGF9vaQADZvT+Mxag3+lOnS9LDZRQuIpJsJoEY2lhi5JP6AhgRilob9PRn/xq0jJKBgoM/aeh8ufdrdi3gKlBr2/qsJR17tj5U7s/O2qH08eR2YOxX4LgzIlMl9EK0NzRPEXgBOpnAZOBu/2sj6HwBKPnZWT2jmZ6GMims40652crm3BdT6eXo5ksifw45JsGM/yuLPi2f1I5zn6aCMtFx7GGv3PKuUKOHrlBb5m3e63/JGWfKjCIMZHnI0IDcW2q/DgSGv1X8V8HQkVAoLJBKkFQW/8gQej2fTE+yxlRBipHOC79IZjrNd411xDmPWJCaBCQUW1ZnSEU6k3YxZ4H7PdyCloLT59JGG6ZzzPd6c/AYfc5oUdtanQk2jUEoqVA+6Mj1NooqBJU4QzaCu074CYg7hE1tjXYxp8/r13jHOgsIe3AyfmkBMBZYXuGQtaW2l20ANQtnpB08rr/9Wxz8sk57Wg4d8kDw4ElXLKV14rEpdJse5/gus6PaLgFor7OjlexP3t7/wNRjwhe7doJ4W4y6WwrLsVbZ+V0oNWMm2JZ428xqfFJotQdiVRJU5uDseGDB+LRfR0bVq51FtM13doU66TZ7F7s6Io2cKe8uJo2EUaa+Vx9wC5fw+oxCzTrYfHI7xQvlPO65Pbx06Q9WcgTBOBRpdPiLAym0+RILjTQLNDsXXx9yOvFycW9SznQXM5CNDr9gtm/WpwmwyadWhISntPEtWKa+lhIv3qLen/ImCic5JGFdqwI+IRsuis6GpvGTLDLPJCr1lUCKNMUIKa5SwcPkc7TxXVcAX4+9ZlmAfIAKdB8kXoeF7waMnquuUfzASeP2/U96CNIyyghZ5acpeifTmbDEgcHjuVuO25QesZ6NZ2CvDrMt+ev65goguS6rrK+EEf7lpkdqM1ZhS5QVdquBEoEzDLZ69LISNZrVhEsJR/JTl+2V2VJrdHRvyQ1HVWKfxst42vt7l0BlxWygiGvLEG+4ES1T9aldOP0Sz55J/7O97m7pSdDIO3xakEWutU46pIg77jBTd6GvRir6/Ov8jPnpXhWyPkpjF0cK2mPGWu7Y1ll5zIieWAAfS2uHkYhz/JsWXa7PIeybRuSU6PDBDK329J2x8a3sbFz5vjytyQShXAc/zOwWu1Do/rTsPAC4cahDrfGQi2tSz4J1oGL3fqZeHHdRmqHb2XhXb1LPo7qNnGgWnE7OclE119oHKM6djO+A12RvFPqhAXzc0A4vynbNl+2qUN8s7qWiEqg++nS/VPj5YfpnzIzP9GvzB9OSf2wjjt3CMkIy5PaJi6NWeopFeHCFIugXMgYukKeEIvSQQ0nyVnjWZLEjU2PU/GenkXFA1evrVgJWwrDQttDikKGQjUcNhRROxryeYb74qA6gLAWyK0FmhUOuEwNTICbQZMHtYoR6d4iKUVBqYi0WEtDKNTYwAQw8zo+lyBRi5bGUqKQ/EVIbPFG7B23oB/rL+Bu4JqIfbyxBi6Y3qxvqG8R31GKmmvtMXtxS8s6qd60TtyMNYvHEdXHTj9U2nWm9cfqk+XPGIO1hQ6Oj6KrObrI3NTan2Nrch085eI79qMVysafjfV9yvqRxkZwzlzaE+PrQTdrWkyd6y/gfu0AUzwKk2U4mCC4bFyNjdOj/tZ+xNBuWKGvoPMjGPlt3M/IjwxSrfF9ouPmTNfRPhc9RvpSWZsC/8hY9zEyUjiHHrxH9IlmGBgVCTNCWxP2qhDmaqMvmr5cVnbojrfKS9RKbiTX9U4T+uYNKrwJwKq243sZ2t2NgpexBp1OAlXhQxpB0OB/SBA6mcQtu3aZSqFQ4b9MoejkEX5//FhtDjY+gT1+Of4Wk5GPX+CmGEKR2Qn3gSeAWeY964a/xt1mX4N1vQpYrU5QaBYowsJ8uWucdXx4ProSwkrF9O6EHmJJmnXBtuTSJO2ZJ+k9N51Lo+Kc99+QeinjM71ye816zDPdl5unXGEvYblVfIpVXOa9dWbkNp6fKaNIoy4YychAgsUUyshMq9dpMPZYL9Tye6/Vqvi72HqELqYPi+pUWTGtNxMzP31vWS554vhphUp0GeAZJxOsdnqWj2b0PBu8CIrQCxfQIiTCex166Iii3vdAqNj18xdB9AlOHwl43ol0JHaw6looN1D2HWolpGQfTvV02H08QiFi2jsGF+qXj12LXec1Xx/0TTdzjOtdl9Cnb8K44PoD0+4VuORRi56dqqLUoZNn0J3o3snmOop5CFe70Nd6SaR72jb9bUSRFt46bnJdW/DjKcy2qaHn1E3OaUdh0MlrWECIrFitbDH7AutQV1VMSVju/YpdPAlZbHfR78T8jMq4eZEb6n04/vcz/jmuuR6RIQX6vg/sHxQWklX8Qp68Qv6MV9JROSi4g85o8tPv878/TV4GDbnDA3blovTZkNl0sI4Vh5ZDsvCgsn5E2WDSULzW9aPgoHUpwH3lPLOPiRd/VCQhXpT7GnIXb5klw1tkcdChuGIqz/pxfvmRqcV5WcG+41P8QyHuLm5abg5Bt39sUF8gdfEbyu3D/+vvn/dWKOgfe10W37XTGFMJlb5UaWrXYbVqcimByGEdLCICc5eZrws6QREcVWMODKgPDNBLdJlcVc/sch12qxbdNJh3PnTpoiIItfV3IYhuH6apiiaw8DIFx8Lw8LZTjE70UUX1Wxv169eqDQBkVdsZMkAzM6MNMFhjnX7lJBM7FlgadqjWMxPlG9lqsWo6O8LS2973fGtVtws4GqpjQPmrtsIg1na5+YydZVVAg9wN5+wIlQdrB8uPOKuxV4eVB7PV+eCeJeOr4uJu1zFYDOX4MF/ijSStXZuEAICciRc/YzjSaOU6HZG/b0SDlHqZTl+8IMCWRtT4C0KClWvO2QcgEgkSUIMhLltonLivDqVqZVdszUMYjGlPsC6UuPy732UoEwMfAULuygyBJEEmApAl0fCpAxwBXSbNix9+MWT68vR1y4yv4C2GT84Waxjs2APW3C2jA8EeB6LQqt7BP9E/0P8GKVVRHgcDW+Pm4nWP7+a0e3d6/5uKnhn6XMu2Ys/qObP1Tmg8+oo2U3Jjmy7+m+yW/Q+uC5zPnFld1T/ZbvEinz564/AIyKhp9MhJOpZm8EKdCAigqFMoSJifUlrn/WK5380HDU+UE2iMIyPUN+yr+U+tzM4Uvb4th5j+8/6/59YV0unK4LYrOuZVB7NMs7a3DS52CBb9wevu9th9jTe470f0x6jP+w75WTXu+/3RJfoSHu5fPS/RuaIsXvAcsLtJq0IhPR1CV2UoQqHIRkIkREZE9jkDq2KRlSuR2FUEwuyiKxzirvznkleVda0yPYJX846qU6xEm5gwxy4b0lyS5mdm3WWxxfGWnar6p4i9lZLzNYVVUBp66lRoaZ5ByrPVlK3souBuWUKMWJaZyUi4AzNn6I3LxDEJxpVbQQpb+reANKgmIX0zX0PYp8PfnJagLkwbD/UGsNpMlgKWNUvLS+5R8kUhITSgtacnWlAK+dR96ZRjrqE7kjLDvsCXNyrT1FXQBHT5OCRTDwL5l/6I9N1ihMVgDi9eBQnaw4yt2+3cRWEu0bHp6fGhTld+zlVzxJ24IgNYSPBTV4BDFPGaiHYY+t+QmqL//SBsChHxm78u1yIycO+PTA4Vrr/Eg2pTUB1arMREfo68aybhoNorkoqp7k2pK7VwSRym9ng/wAsZpLnVkTqaAoxobpLDsg+PyZn3QSbQnUgBRZSpF1QbkKXLt2U/K8UfDzQxmNPiIPcEyTQxuYGSlMGaBL4LRIMrL6MGM7r604cigPQkG5aBZm7fiV2rACoABIOj1BQdcLBVBJgQr1KAAUsJDSl7iAqlUqUBBy4RHcqEygZ7xN/JAS2kAlA7gMqawgOgVATUwV+lgBqkEUrKWqJCKVVpoAt1RIfSp7IhAZ4fmQPOl/y63iSAjroJLWeGMicyhQK8E9LFurexs8uJ7HOnHUsVYOEnZuwbECSPLsE+VtLU5E2Xcv4DiRQuf3ajumK3OW3/Tb1mlb+MIHvD/YxPZYR7wE94lEuY/Mn6LCIKvJrCgxmFkwMyQ1uo2D3yiWkm7kT8xij2Ogh2f0LBh/NijNnlV0ZeXeqOeMkxlVmnxe5bsXhmduF3lWuASrdBRr5/BU+eEyVZUTXdMC3bcT0fACEYQTGcICmaYTleEA1Gk9litdkdTpfbI5UL3UbvnQ7a1EWWIMKg7sSxNRnikBJ3OO6gwEDYerjkQhE67vkBQWHUXy4RbpsXWYioY+lY2chlMXCGZLDBE7Yo+iJkLu8k15eIcTB6DoDC03QSmmgAOhiIGCMuKdqJy4uWG+EMnveiklRmotEOK26MRA/Wq2yceAhGqLSEHOFR7AyRjqeXUJThUi/4mDcrjOg2R91HX29HQMgNfWgcH/TUIQsS3pxxA+7jnR7b3CK1KSpD/9ZZRYuwTXN7OWCFRvM4pYJWiwQ9kih0zGUp1L+FF88YdOhGtErkumlDf5SgudXRbkVBqj3AWkaWxyEidaa4aH4/yGgMc+lt8NKR3Nd9tO1PWumt/bKVRXMi9/FbBuzyPe5cIB6R3ri9wqjfqdJ21uKA8sa/lLqHuezYcko4hQPtblL7F1g7DAAAAA\x3d\x3d\x22) format(\x22woff2\x22)}\n.",[1],"iconfont{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:iconfont!important;font-size:16px;font-style:normal}\n.",[1],"icon-Check:before{content:\x22\\e601\x22}\n.",[1],"icon-BackChevron:before{content:\x22\\e602\x22}\n.",[1],"icon-jqqd:before{content:\x22\\e603\x22}\n.",[1],"icon-icon-qichexinghao:before{content:\x22\\e604\x22}\n.",[1],"icon-icon-qichepiaolianxian:before{content:\x22\\e605\x22}\n.",[1],"icon-Path:before{content:\x22\\e606\x22}\n.",[1],"icon-chaopiao:before{content:\x22\\e607\x22}\n.",[1],"icon-daizhifux:before{content:\x22\\e608\x22}\n.",[1],"icon-chupiaozhongx:before{content:\x22\\e609\x22}\n.",[1],"icon-chupiaochenggong:before{content:\x22\\e60b\x22}\n.",[1],"icon-checibeijingqipaox:before{content:\x22\\e60c\x22}\n.",[1],"icon-gouxuanx:before{content:\x22\\e60d\x22}\n.",[1],"icon-kanjian:before{content:\x22\\e60e\x22}\n.",[1],"icon-jisuchupiao:before{content:\x22\\e60f\x22}\n.",[1],"icon-jiasubaotongzhi:before{content:\x22\\e610\x22}\n.",[1],"icon-liebiaoyegouxuanx:before{content:\x22\\e611\x22}\n.",[1],"icon-qiangpiaoshibai:before{content:\x22\\e612\x22}\n.",[1],"icon-liebiaoyechangjiantoux:before{content:\x22\\e613\x22}\n.",[1],"icon-mima:before{content:\x22\\e614\x22}\n.",[1],"icon-qingkong:before{content:\x22\\e615\x22}\n.",[1],"icon-quxiaoshibaideng:before{content:\x22\\e616\x22}\n.",[1],"icon-shouji:before{content:\x22\\e617\x22}\n.",[1],"icon-shaixuanx:before{content:\x22\\e618\x22}\n.",[1],"icon-shuomingx:before{content:\x22\\e619\x22}\n.",[1],"icon-tianjia:before{content:\x22\\e61a\x22}\n.",[1],"icon-weigouxuanx:before{content:\x22\\e61b\x22}\n.",[1],"icon-xuanze:before{content:\x22\\e61c\x22}\n.",[1],"icon-tongzhi:before{content:\x22\\e61d\x22}\n.",[1],"icon-tuigaiwuyou:before{content:\x22\\e61e\x22}\n.",[1],"icon-weixintixing:before{content:\x22\\e61f\x22}\n.",[1],"icon-yanjing:before{content:\x22\\e620\x22}\n.",[1],"icon-yifache:before{content:\x22\\e621\x22}\n.",[1],"icon-zhifuchaoshi:before{content:\x22\\e622\x22}\n.",[1],"icon-zhinengtuijiandianzhuangtux:before{content:\x22\\e623\x22}\n.",[1],"icon-Delete:before{content:\x22\\e624\x22}\n.",[1],"icon-Path1:before{content:\x22\\e625\x22}\n.",[1],"icon-CombinedShape:before{content:\x22\\e626\x22}\n.",[1],"icon-BackChevron1:before{content:\x22\\e627\x22}\n.",[1],"icon-Contacts:before{content:\x22\\e628\x22}\n.",[1],"icon-ttk_ticketbooking_pa:before{content:\x22\\e629\x22}\n.",[1],"icon-train:before{content:\x22\\e62a\x22}\n.",[1],"icon-weigouxuanx-disable:before{content:\x22\\e62c\x22}\n.",[1],"icon-gouxuankuang:before{content:\x22\\e60a\x22}\n.",[1],"icon-juan:before{content:\x22\\e62b\x22}\n.",[1],"icon-liwu:before{content:\x22\\e62d\x22}\n.",[1],"icon-huochetou:before{content:\x22\\e62e\x22}\n.",[1],"icon-shuoming:before{content:\x22\\e62f\x22}\n.",[1],"icon-zhuanzhe:before{content:\x22\\e630\x22}\n",];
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
setCssToHead(["[is\x3d\x22components/badge-img/index\x22]{width:100%}\n[is\x3d\x22components/badge/badge\x22]{width:100%}\n[is\x3d\x22food/pages/mt/npm/_hfe/max-lifecycle_5.0.1/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food/pages/mt/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_hfe/max-image_4.0.5-beta.12/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22food2/pages/npm/_max/leez-invalid-state_2.3.37/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-pan-view_1.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_meishi/filter_0.1.35/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/smart-tag_0.1.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/star_1.0.7/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gcpoi-skyline/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@max/mbc-animate-view/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-scrollpicker/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22max-base/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22max-base/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22mc-one-base/react-native/MRNComponents/ActivityIndicator/index\x22]{align-items:center;display:flex;justify-content:center}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22pepper/components/loading/loading\x22]{width:100%}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/parser\x22]{-webkit-overflow-scrolling:touch;display:block;overflow:auto}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/trees/trees\x22]{display:inline}\n[is\x3d\x22shangou/npm/r2x/module-container/lib/container/index\x22]{position:relative}\n[is\x3d\x22shangou/sub-trade/restaurant/sg-scroll-view/sg-scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22sub_medicine2/medicine2/pages/wmp/drug-poi/scroll-view/scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22ticketMaxLanding/components/calendar/Components/CalendarCell\x22]{height:100%;width:100%}\n[is\x3d\x22ticketMaxLanding/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-image_4.1.0/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketOrderDetail/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-image_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-loading-icon_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22waimai-mt-sub-1/packages/restaurant/restaurant/mach_pro_waimai_restaurant_food_list_page/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_combo_page_general/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_shop_cart_main/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22waimai-mt/npm/r2x/module-container1_5_2/lib/container/index\x22]{position:relative}\n[is\x3d\x22waimai-mt/pages/index/components/mt-back/mt-back\x22]{-webkit-box-flex:0;-webkit-flex:0 0 auto;flex:0 0 auto}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/cities\x22]{height:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/keyword\x22]{height:100%}\n",])();setCssToHead([],undefined,{path:"./train/app.wxss"})();;__wxAppCode__['train/pages/passenger/notice-tips/notice-tips.wxss'] = setCssToHead([[2,"./train/pages/passenger/notice-tips/notice-tips.wxss"]],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/passenger/notice-tips/notice-tips.wxss:1:381)",{path:"./train/pages/passenger/notice-tips/notice-tips.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/train/');$gwx97_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_0 || [];
function gz$gwx97_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([3,'t-cell link'])
Z([3,'t-cell-icon'])
Z([3,'iconfont icon-train'])
Z([[7],[3,'username']])
Z([3,'t-cell-fill a'])
Z([3,'main-info a'])
Z([a,[[7],[3,'username']]])
Z([3,'second-info'])
Z([3,'使用当前12306账号购票'])
Z([3,'t-cell-fill layout-flex'])
Z([3,'layout-flex-fill'])
Z([3,'main-info'])
Z([3,'登录12306账号'])
Z(z[8])
Z([3,'出票更快，成功率更高'])
Z([3,'third-info'])
Z([3,' 马上登录 '])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_0=true;
var x=['./train/components/12306/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_0_1()
var xC=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',2,e,s,gg)
var cF=_n('text')
_rz(z,cF,'class',3,e,s,gg)
_(fE,cF)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
var hG=_n('view')
_rz(z,hG,'class',5,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',6,e,s,gg)
var cI=_oz(z,7,e,s,gg)
_(oH,cI)
_(hG,oH)
var oJ=_n('view')
_rz(z,oJ,'class',8,e,s,gg)
var lK=_oz(z,9,e,s,gg)
_(oJ,lK)
_(hG,oJ)
_(oD,hG)
}
else{oD.wxVkey=2
var aL=_n('view')
_rz(z,aL,'class',10,e,s,gg)
var tM=_n('view')
_rz(z,tM,'class',11,e,s,gg)
var eN=_n('view')
_rz(z,eN,'class',12,e,s,gg)
var bO=_oz(z,13,e,s,gg)
_(eN,bO)
_(tM,eN)
var oP=_n('view')
_rz(z,oP,'class',14,e,s,gg)
var xQ=_oz(z,15,e,s,gg)
_(oP,xQ)
_(tM,oP)
_(aL,tM)
var oR=_n('view')
_rz(z,oR,'class',16,e,s,gg)
var fS=_oz(z,17,e,s,gg)
_(oR,fS)
_(aL,oR)
_(oD,aL)
}
oD.wxXCkey=1
_(r,xC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/12306/index.wxml'] = [$gwx97_XC_0, './train/components/12306/index.wxml'];else __wxAppCode__['train/components/12306/index.wxml'] = $gwx97_XC_0( './train/components/12306/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/components/12306/index.wxss'] = setCssToHead([[2,"./train/scss/base.wxss"],[2,"./train/scss/fonts/iconfont.wxss"],".",[1],"t-cell{height:",[0,128],"}\n.",[1],"icon-train{font-size:",[0,42],"}\n.",[1],"main-info{color:#333;font-size:",[0,30],";margin-bottom:",[0,4],"}\n.",[1],"second-info{color:#999;font-size:",[0,26],"}\n.",[1],"third-info{color:#b2b2b2;font-size:",[0,26],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/components/12306/index.wxss:1:3551)",{path:"./train/components/12306/index.wxss"});
}$gwx97_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_1 || [];
function gz$gwx97_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appParameter']])
Z([3,'bindcontact'])
Z([3,'binderror'])
Z([3,'bindgetphonenumber'])
Z([3,'bindgetuserinfo'])
Z([3,'handleTap'])
Z([a,[3,'custom-class zan-btn '],[[2,'?:'],[[7],[3,'inGroup']],[1,'zan-btn--group'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isLast']],[1,'zan-btn--last'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'size']],[[2,'+'],[1,'zan-btn--'],[[7],[3,'size']]],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'size']],[1,'mini']],[1,'zan-btn--plain'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'plain']],[1,'zan-btn--plain'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'type']],[[2,'+'],[1,'zan-btn--'],[[7],[3,'type']]],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'loading']],[1,'zan-btn--loading'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'disabled']],[1,'zan-btn--disabled'],[1,'']]])
Z([[7],[3,'disabled']])
Z([3,'button-hover'])
Z([[7],[3,'hoverStartTime']])
Z([[7],[3,'hoverStayTime']])
Z([[7],[3,'hoverStopPropagation']])
Z([[7],[3,'lang']])
Z([[7],[3,'openType']])
Z([[7],[3,'sendMessageImg']])
Z([[7],[3,'sendMessagePath']])
Z([[7],[3,'sendMessageTitle']])
Z([[7],[3,'sessionFrom']])
Z([[7],[3,'showMessageCard']])
Z([3,'display: flex;flex-direction: row;align-items: center;justify-content: center;'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_1=true;
var x=['./train/components/btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_1_1()
var hU=_mz(z,'button',['appParameter',0,'bindcontact',1,'binderror',1,'bindgetphonenumber',2,'bindgetuserinfo',3,'bindtap',4,'class',5,'disabled',6,'hoverClass',7,'hoverStartTime',8,'hoverStayTime',9,'hoverStopPropagation',10,'lang',11,'openType',12,'sendMessageImg',13,'sendMessagePath',14,'sendMessageTitle',15,'sessionFrom',16,'showMessageCard',17,'style',18],[],e,s,gg)
var oV=_n('slot')
_(hU,oV)
_(r,hU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/btn/index.wxml'] = [$gwx97_XC_1, './train/components/btn/index.wxml'];else __wxAppCode__['train/components/btn/index.wxml'] = $gwx97_XC_1( './train/components/btn/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/components/btn/index.wxss'] = setCssToHead([".",[1],"zan-btn{background-color:#fff;border-radius:2px;box-sizing:border-box;color:#333;font-size:16px;height:45px;line-height:45px;overflow:visible;padding-left:15px;padding-right:15px;position:relative;text-align:center;text-decoration:none;vertical-align:middle}\n.",[1],"zan-btn--group{margin-bottom:10px}\n.",[1],"zan-btn::after{border:1px solid #e5e5e5;border-radius:4px;box-sizing:border-box;content:\x22\x22;height:200%;left:0;pointer-events:none;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:200%}\n.",[1],"zan-btn--primary{background-color:#4b0;color:#fff}\n.",[1],"zan-btn--primary::after{border-color:#0a0}\n.",[1],"zan-btn--warn{background-color:#f85;color:#fff}\n.",[1],"zan-btn--warn::after{border-color:#f85}\n.",[1],"zan-btn--danger{background-color:#f44;color:#fff}\n.",[1],"zan-btn--danger::after{border-color:#e33}\n.",[1],"zan-btn--small{display:inline-block;font-size:12px;height:30px;line-height:30px}\n.",[1],"zan-btn--small.",[1],"zan-btn--group{margin-bottom:0;margin-right:5px}\n.",[1],"zan-btn--mini{display:inline-block;font-size:10px;height:22px;line-height:21px;padding-left:5px;padding-right:5px}\n.",[1],"zan-btn--mini.",[1],"zan-btn--group{margin-bottom:0;margin-right:5px}\n.",[1],"zan-btn--large{border:none;border-radius:0;height:50px;line-height:50px}\n.",[1],"zan-btn--large.",[1],"zan-btn--group{margin-bottom:0}\n.",[1],"zan-btn--plain.",[1],"zan-btn{background-color:initial}\n.",[1],"zan-btn--plain.",[1],"zan-btn--primary{color:#06bf04}\n.",[1],"zan-btn--plain.",[1],"zan-btn--warn{color:#f60}\n.",[1],"zan-btn--plain.",[1],"zan-btn--danger{color:#f44}\n.",[1],"button-hover{opacity:.9}\n.",[1],"zan-btn--loading{color:transparent;opacity:1}\n.",[1],"zan-btn--loading::before{-webkit-animation:btn-spin .6s linear;animation:btn-spin .6s linear;-webkit-animation-iteration-count:infinite;animation-iteration-count:infinite;border:3px solid #e5e5e5;border-radius:8px;border-top-color:#666;box-sizing:border-box;content:\x22 \x22;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}\n.",[1],"zan-btn--danger.",[1],"zan-btn--loading::before,.",[1],"zan-btn--primary.",[1],"zan-btn--loading::before,.",[1],"zan-btn--warn.",[1],"zan-btn--loading::before{border-color:#fff rgba(0,0,0,.1) rgba(0,0,0,.1)}\n@-webkit-keyframes btn-spin{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes btn-spin{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}.",[1],"zan-btn.",[1],"zan-btn--disabled{background:#f8f8f8!important;color:#999!important;cursor:not-allowed!important;opacity:1!important}\n.",[1],"zan-btn.",[1],"zan-btn--disabled,.",[1],"zan-btn.",[1],"zan-btn--disabled::after{border-color:#e5e5e5!important}\n.",[1],"zan-btn--group.",[1],"zan-btn--last{margin-bottom:0;margin-right:0}\n",],undefined,{path:"./train/components/btn/index.wxss"});
}$gwx97_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_2 || [];
function gz$gwx97_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'pop pop--'],[[7],[3,'type']],[3,' '],[[2,'?:'],[[7],[3,'show']],[1,'pop--show'],[1,'']]])
Z([[7],[3,'overlay']])
Z([3,'handleMaskClick'])
Z([a,[3,'pop__mask '],[[2,'?:'],[[7],[3,'showOverlay']],[1,''],[1,'pop__mask--hide']]])
Z([3,'pop__container'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_2=true;
var x=['./train/components/common/pop-manager/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_2_1()
var oX=_n('view')
_rz(z,oX,'class',0,e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,1,e,s,gg)){lY.wxVkey=1
var aZ=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
_(lY,aZ)
}
var t1=_n('view')
_rz(z,t1,'class',4,e,s,gg)
var e2=_n('slot')
_(t1,e2)
_(oX,t1)
lY.wxXCkey=1
_(r,oX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/common/pop-manager/index.wxml'] = [$gwx97_XC_2, './train/components/common/pop-manager/index.wxml'];else __wxAppCode__['train/components/common/pop-manager/index.wxml'] = $gwx97_XC_2( './train/components/common/pop-manager/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/components/common/pop-manager/index.wxss'] = setCssToHead([".",[1],"pop{visibility:hidden}\n.",[1],"pop--show{visibility:visible}\n.",[1],"pop__mask{background:rgba(0,0,0,.7);bottom:0;display:none;left:0;position:fixed;right:0;top:0;z-index:200}\n.",[1],"pop__mask--hide{background:0 0}\n.",[1],"pop__container{left:50%;opacity:0;position:fixed;top:50%;-webkit-transform:translate3d(-50%,-50%,0);transform:translate3d(-50%,-50%,0);-webkit-transform-origin:center;transform-origin:center;-webkit-transition:all .4s ease;transition:all .4s ease;z-index:201}\n.",[1],"pop--show .",[1],"pop__container{opacity:1}\n.",[1],"pop--show .",[1],"pop__mask{display:block}\n.",[1],"pop--left .",[1],"pop__container{left:0;top:50%;-webkit-transform:translate3d(-100%,-50%,0);transform:translate3d(-100%,-50%,0)}\n.",[1],"pop--show.",[1],"pop--left .",[1],"pop__container{-webkit-transform:translate3d(0,-50%,0);transform:translate3d(0,-50%,0)}\n.",[1],"pop--right .",[1],"pop__container{left:auto;right:0;top:50%;-webkit-transform:translate3d(100%,-50%,0);transform:translate3d(100%,-50%,0)}\n.",[1],"pop--show.",[1],"pop--right .",[1],"pop__container{-webkit-transform:translate3d(0,-50%,0);transform:translate3d(0,-50%,0)}\n.",[1],"pop--bottom .",[1],"pop__container{bottom:0;left:50%;top:auto;-webkit-transform:translate3d(-50%,100%,0);transform:translate3d(-50%,100%,0)}\n.",[1],"pop--show.",[1],"pop--bottom .",[1],"pop__container{-webkit-transform:translate3d(-50%,0,0);transform:translate3d(-50%,0,0)}\n.",[1],"pop--top .",[1],"pop__container{left:50%;top:0;-webkit-transform:translate3d(-50%,-100%,0);transform:translate3d(-50%,-100%,0)}\n.",[1],"pop--show.",[1],"pop--top .",[1],"pop__container{-webkit-transform:translate3d(-50%,0,0);transform:translate3d(-50%,0,0)}\n",],undefined,{path:"./train/components/common/pop-manager/index.wxss"});
}$gwx97_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_3 || [];
function gz$gwx97_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'center'])
Z([3,'zan-dialog--container'])
Z([[7],[3,'title']])
Z([3,'zan-dialog__header'])
Z([a,[[7],[3,'title']]])
Z([a,[3,'zan-dialog__content '],[[2,'?:'],[[7],[3,'title']],[1,'zan-dialog__content--title'],[1,'']]])
Z([a,[3,'text-align: '],[[2,'||'],[[7],[3,'messageAlign']],[1,'left']]])
Z([a,[[7],[3,'message']]])
Z([a,[3,'zan-dialog__footer '],[[2,'?:'],[[7],[3,'buttonsShowVertical']],[1,'zan-dialog__footer--vertical'],[1,'zan-dialog__footer--horizon']]])
Z([[7],[3,'buttons']])
Z([3,'index'])
Z([3,'handleButtonClick'])
Z([3,'zan-dialog__button'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'zan-dialog__button-inside--first'],[1,'zan-dialog__button-inside']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([[6],[[7],[3,'item']],[3,'openType']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'navigator']])
Z([[6],[[6],[[7],[3,'item']],[3,'navigatorData']],[3,'appId']])
Z([3,''])
Z([3,'navigate'])
Z([[6],[[6],[[7],[3,'item']],[3,'navigatorData']],[3,'path']])
Z([a,[3,'color: '],[[2,'||'],[[6],[[7],[3,'item']],[3,'color']],[1,'#333']],[3,'; font-size: '],[[2,'||'],[[6],[[7],[3,'item']],[3,'fontSize']],[1,'32rpx']]])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'target']],[1,'miniProgram']])
Z([[6],[[6],[[7],[3,'item']],[3,'navigatorData']],[3,'url']])
Z([[6],[[6],[[7],[3,'item']],[3,'navigatorData']],[3,'envVersion']])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([a,z[22][1],z[22][2],z[22][3],z[22][4]])
Z([a,z[26][1]])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([a,z[22][1],z[22][2],[3,'; font-size: 22rpx']])
Z([a,[[6],[[7],[3,'item']],[3,'tag']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_3=true;
var x=['./train/components/dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_3_1()
var o4=_mz(z,'pop-manager',['show',0,'type',1],[],e,s,gg)
var x5=_n('view')
_rz(z,x5,'class',2,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,3,e,s,gg)){o6.wxVkey=1
var f7=_n('view')
_rz(z,f7,'class',4,e,s,gg)
var c8=_oz(z,5,e,s,gg)
_(f7,c8)
_(o6,f7)
}
var h9=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var o0=_n('text')
var cAB=_oz(z,8,e,s,gg)
_(o0,cAB)
_(h9,o0)
_(x5,h9)
var oBB=_n('view')
_rz(z,oBB,'class',9,e,s,gg)
var lCB=_v()
_(oBB,lCB)
var aDB=function(eFB,tEB,bGB,gg){
var xIB=_mz(z,'zan-button',['bind:btnclick',12,'class',1,'customClass',2,'data-type',3,'openType',4],[],eFB,tEB,gg)
var fKB=_n('view')
var cLB=_v()
_(fKB,cLB)
if(_oz(z,17,eFB,tEB,gg)){cLB.wxVkey=1
var hMB=_mz(z,'navigator',['appId',18,'extraData',1,'openType',2,'path',3,'style',4,'target',5,'url',6,'version',7],[],eFB,tEB,gg)
var oNB=_oz(z,26,eFB,tEB,gg)
_(hMB,oNB)
_(cLB,hMB)
}
else{cLB.wxVkey=2
var cOB=_n('view')
_rz(z,cOB,'style',27,eFB,tEB,gg)
var oPB=_oz(z,28,eFB,tEB,gg)
_(cOB,oPB)
_(cLB,cOB)
}
cLB.wxXCkey=1
_(xIB,fKB)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,29,eFB,tEB,gg)){oJB.wxVkey=1
var lQB=_n('text')
_rz(z,lQB,'style',30,eFB,tEB,gg)
var aRB=_oz(z,31,eFB,tEB,gg)
_(lQB,aRB)
_(oJB,lQB)
}
oJB.wxXCkey=1
_(bGB,xIB)
return bGB
}
lCB.wxXCkey=4
_2z(z,10,aDB,e,s,gg,lCB,'item','index','index')
_(x5,oBB)
o6.wxXCkey=1
_(o4,x5)
_(r,o4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/dialog/index.wxml'] = [$gwx97_XC_3, './train/components/dialog/index.wxml'];else __wxAppCode__['train/components/dialog/index.wxml'] = $gwx97_XC_3( './train/components/dialog/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/components/dialog/index.wxss'] = setCssToHead([".",[1],"zan-dialog--container{background-color:#fff;border-radius:4px;color:#333;font-size:16px;overflow:hidden;width:80vw}\n.",[1],"zan-dialog__header{padding:15px 0 0;text-align:center}\n.",[1],"zan-dialog__content{line-height:1.5;min-height:40px;padding:15px 20px;position:relative}\n.",[1],"zan-dialog__content::after{border:solid #e5e5e5;border-width:0 0 1px;box-sizing:border-box;content:\x22\x22;height:200%;left:0;pointer-events:none;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:200%}\n.",[1],"zan-dialog__content--title{color:#999;font-size:14px}\n.",[1],"zan-dialog__footer{overflow:hidden}\n.",[1],"zan-dialog__button{-webkit-box-flex:1;flex:1}\n.",[1],"zan-dialog__button-inside,.",[1],"zan-dialog__button-inside--first{height:50px;line-height:50px;margin-bottom:0}\n.",[1],"zan-dialog__button-inside--first::after,.",[1],"zan-dialog__button-inside::after{border-radius:0;border-width:0}\n.",[1],"zan-dialog__footer--horizon{display:-webkit-box;display:flex}\n.",[1],"zan-dialog__footer--horizon .",[1],"zan-dialog__button-inside::after{border-left-width:1px}\n.",[1],"zan-dialog__footer--vertical .",[1],"zan-dialog__button-inside::after{border-top-width:1px}\n",],undefined,{path:"./train/components/dialog/index.wxss"});
}$gwx97_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_4 || [];
function gz$gwx97_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'error-page-container'])
Z([3,'error-content'])
Z([3,'error-page-image'])
Z([[7],[3,'bgImage']])
Z([3,'error-tips'])
Z([a,[[7],[3,'errorTips']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_4=true;
var x=['./train/components/error-page/error-page.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_4_1()
var eTB=_n('view')
_rz(z,eTB,'class',0,e,s,gg)
var bUB=_n('view')
_rz(z,bUB,'class',1,e,s,gg)
var oVB=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(bUB,oVB)
var xWB=_n('view')
_rz(z,xWB,'class',4,e,s,gg)
var oXB=_oz(z,5,e,s,gg)
_(xWB,oXB)
_(bUB,xWB)
_(eTB,bUB)
_(r,eTB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/error-page/error-page.wxml'] = [$gwx97_XC_4, './train/components/error-page/error-page.wxml'];else __wxAppCode__['train/components/error-page/error-page.wxml'] = $gwx97_XC_4( './train/components/error-page/error-page.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/components/error-page/error-page.wxss'] = setCssToHead([".",[1],"error-page-container{display:flex;height:100%;justify-content:center;text-align:center;width:100%}\n.",[1],"error-page-container .",[1],"error-content{margin-top:",[0,300],"}\n.",[1],"error-page-container .",[1],"error-page-image{height:",[0,256],";width:",[0,320],"}\n.",[1],"error-page-container .",[1],"error-tips{color:#999;font-size:",[0,26],";margin:",[0,6]," 0}\n",],undefined,{path:"./train/components/error-page/error-page.wxss"});
}$gwx97_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_5 || [];
function gz$gwx97_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'fillPassengerInfo']],[3,'isShowFillPassengerModal']])
Z([3,'fill-passenger-id'])
Z([3,'modal-content'])
Z([3,'showPayDetailHandler'])
Z([3,'close-icon'])
Z([3,'https://p0.meituan.net/travelcube/38d3f9637ec07438cd65d4de4c4323961719.png'])
Z([3,'title'])
Z([3,'补充证件信息'])
Z([3,'desc'])
Z([3,'为保障顺利购票，需补充以下1名乘客证件信息'])
Z([3,'fill-container'])
Z([3,'passenger-name'])
Z([3,'name'])
Z([a,[[6],[[6],[[7],[3,'fillPassengerInfo']],[3,'passenger']],[3,'passenger_name']]])
Z([3,'type'])
Z([a,[[6],[[6],[[7],[3,'fillPassengerInfo']],[3,'passenger']],[3,'passenger_type_name']],[3,'票']])
Z([[7],[3,'showErrorMessage']])
Z([3,'error-message'])
Z([3,'请输入正确的证件号码'])
Z([3,'passenger-id-container'])
Z([1,true])
Z([3,'handlePersonPhoneBlur'])
Z([3,'handlePersonPhoneFocus'])
Z([3,'inputHanler'])
Z([3,'passenger-id'])
Z([a,[3,'请填写'],[[6],[[6],[[7],[3,'fillPassengerInfo']],[3,'passenger']],[3,'passenger_id_no']],[3,'身份证号']])
Z([3,'passenger-placeholder'])
Z([3,'idcard'])
Z([[7],[3,'fillPassengerIdNo']])
Z([3,'clearPhoneHandler'])
Z([3,'clear'])
Z([3,'https://p0.meituan.net/travelcube/83ca764bd3fc487f806f096521813b3c361.png@32w_32h_80q'])
Z([3,'button-container'])
Z(z[3])
Z([3,'default-button cancel-button'])
Z([3,'取消'])
Z([3,'submitOrderHandler'])
Z([3,'default-button submit-button'])
Z([3,'确定'])
Z(z[3])
Z([3,'noop'])
Z([3,'fill-passenger-id-mask'])
Z([[2,'!'],[[6],[[7],[3,'fillPassengerInfo']],[3,'isShowFillPassengerModal']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_5=true;
var x=['./train/components/fill-passenger-id/fill-passenger-id.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_5_1()
var cZB=_n('view')
var h1B=_v()
_(cZB,h1B)
if(_oz(z,0,e,s,gg)){h1B.wxVkey=1
var o2B=_n('view')
_rz(z,o2B,'class',1,e,s,gg)
var c3B=_n('view')
_rz(z,c3B,'class',2,e,s,gg)
var o4B=_mz(z,'image',['bindtap',3,'class',1,'src',2],[],e,s,gg)
_(c3B,o4B)
var l5B=_n('text')
_rz(z,l5B,'class',6,e,s,gg)
var a6B=_oz(z,7,e,s,gg)
_(l5B,a6B)
_(c3B,l5B)
var t7B=_n('text')
_rz(z,t7B,'class',8,e,s,gg)
var e8B=_oz(z,9,e,s,gg)
_(t7B,e8B)
_(c3B,t7B)
var b9B=_n('view')
_rz(z,b9B,'class',10,e,s,gg)
var xAC=_n('view')
_rz(z,xAC,'class',11,e,s,gg)
var oBC=_n('text')
_rz(z,oBC,'class',12,e,s,gg)
var fCC=_oz(z,13,e,s,gg)
_(oBC,fCC)
_(xAC,oBC)
var cDC=_n('text')
_rz(z,cDC,'class',14,e,s,gg)
var hEC=_oz(z,15,e,s,gg)
_(cDC,hEC)
_(xAC,cDC)
_(b9B,xAC)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,16,e,s,gg)){o0B.wxVkey=1
var oFC=_n('text')
_rz(z,oFC,'class',17,e,s,gg)
var cGC=_oz(z,18,e,s,gg)
_(oFC,cGC)
_(o0B,oFC)
}
var oHC=_n('view')
_rz(z,oHC,'class',19,e,s,gg)
var lIC=_mz(z,'input',['adjustPosition',20,'bindblur',1,'bindfocus',2,'bindinput',3,'class',4,'placeholder',5,'placeholderClass',6,'type',7,'value',8],[],e,s,gg)
_(oHC,lIC)
var aJC=_mz(z,'image',['bindtap',29,'class',1,'src',2],[],e,s,gg)
_(oHC,aJC)
_(b9B,oHC)
o0B.wxXCkey=1
_(c3B,b9B)
var tKC=_n('view')
_rz(z,tKC,'class',32,e,s,gg)
var eLC=_mz(z,'view',['bindtap',33,'class',1],[],e,s,gg)
var bMC=_n('text')
var oNC=_oz(z,35,e,s,gg)
_(bMC,oNC)
_(eLC,bMC)
_(tKC,eLC)
var xOC=_mz(z,'view',['bindtap',36,'class',1],[],e,s,gg)
var oPC=_n('text')
var fQC=_oz(z,38,e,s,gg)
_(oPC,fQC)
_(xOC,oPC)
_(tKC,xOC)
_(c3B,tKC)
_(o2B,c3B)
_(h1B,o2B)
}
var cRC=_mz(z,'view',['bindtap',39,'catch:touchmove',1,'class',2,'hidden',3],[],e,s,gg)
_(cZB,cRC)
h1B.wxXCkey=1
h1B.wxXCkey=3
_(r,cZB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/fill-passenger-id/fill-passenger-id.wxml'] = [$gwx97_XC_5, './train/components/fill-passenger-id/fill-passenger-id.wxml'];else __wxAppCode__['train/components/fill-passenger-id/fill-passenger-id.wxml'] = $gwx97_XC_5( './train/components/fill-passenger-id/fill-passenger-id.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/components/fill-passenger-id/fill-passenger-id.wxss'] = setCssToHead([".",[1],"fill-passenger-id{bottom:0;left:0;position:fixed;width:100%;z-index:103}\n.",[1],"fill-passenger-id-mask{background:#000;height:100%;left:0;opacity:.5;position:fixed;top:0;width:100%;z-index:102}\n.",[1],"fill-passenger-id .",[1],"modal-content{background:#fff;border-top-left-radius:",[0,24],";border-top-right-radius:",[0,24],";bottom:",[0,96],";display:flex;flex-direction:column;left:0;padding:",[0,28]," ",[0,24]," ",[0,24],";position:fixed;right:0;transition:all .25s ease-in-out}\n.",[1],"fill-passenger-id .",[1],"modal-content .",[1],"close-icon{height:",[0,48],";position:absolute;right:",[0,30],";top:",[0,24],";width:",[0,48],"}\n.",[1],"fill-passenger-id .",[1],"modal-content .",[1],"title{color:#202020;font-family:PingFangSC-Semibold;font-size:",[0,32],";font-weight:600;line-height:",[0,40],";padding-bottom:",[0,28],";text-align:center}\n.",[1],"fill-passenger-id .",[1],"modal-content .",[1],"desc{color:#630;font-size:",[0,24],";padding-bottom:",[0,58],";text-align:center}\n.",[1],"fill-passenger-id .",[1],"modal-content .",[1],"fill-container .",[1],"passenger-name{align-items:center;display:flex;flex-direction:row}\n.",[1],"fill-passenger-id .",[1],"modal-content .",[1],"fill-container .",[1],"name{color:#000;font-size:",[0,32],";line-height:",[0,44],"}\n.",[1],"fill-passenger-id .",[1],"modal-content .",[1],"fill-container .",[1],"type{border:1px solid rgba(0,0,0,.24);border-radius:",[0,6],";color:rgba(0,0,0,.6);font-size:",[0,20],";font-weight:500;line-height:",[0,28],";margin-left:",[0,12],";padding:",[0,4]," ",[0,10],"}\n.",[1],"fill-passenger-id .",[1],"modal-content .",[1],"fill-container .",[1],"passenger-id-container{position:relative}\n.",[1],"fill-passenger-id .",[1],"modal-content .",[1],"fill-container .",[1],"passenger-id{box-shadow:inset 0 -2px 0 0 #eee;color:#000;font-size:",[0,28],";padding:",[0,23]," 0}\n.",[1],"fill-passenger-id .",[1],"modal-content .",[1],"fill-container .",[1],"passenger-placeholder{color:#b2b2b2;font-size:",[0,28],"}\n.",[1],"fill-passenger-id .",[1],"modal-content .",[1],"fill-container .",[1],"clear{bottom:",[0,24],";height:",[0,32],";position:absolute;right:0;width:",[0,32],";z-index:11}\n.",[1],"fill-passenger-id .",[1],"modal-content .",[1],"error-message{color:#e02020;font-size:",[0,24],"}\n.",[1],"fill-passenger-id .",[1],"modal-content .",[1],"button-container{align-items:center;display:flex;justify-content:space-between;margin-top:",[0,48],"}\n.",[1],"fill-passenger-id .",[1],"modal-content .",[1],"button-container .",[1],"default-button{align-items:center;border-radius:",[0,48],";display:flex;flex:1;justify-content:center;padding:",[0,24]," 0}\n.",[1],"fill-passenger-id .",[1],"modal-content .",[1],"button-container .",[1],"default-button wx-text{color:#000;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;line-height:",[0,42],"}\n.",[1],"fill-passenger-id .",[1],"modal-content .",[1],"button-container .",[1],"cancel-button{background:rgba(0,0,0,.06);margin-right:",[0,18],"}\n.",[1],"fill-passenger-id .",[1],"modal-content .",[1],"button-container .",[1],"submit-button{background-image:linear-gradient(135deg,#ffd100,#ffc60c)}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/components/fill-passenger-id/fill-passenger-id.wxss:1:2171)",{path:"./train/components/fill-passenger-id/fill-passenger-id.wxss"});
}$gwx97_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_6 || [];
function gz$gwx97_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noop'])
Z([a,[3,'half-modal '],[[2,'?:'],[[7],[3,'show']],[1,'show'],[1,'']]])
Z([3,'handleHide'])
Z([3,'mask'])
Z([[2,'!'],[[7],[3,'show']]])
Z([3,'half-modal-content'])
Z([a,[3,'height: '],[[7],[3,'height']]])
Z([[7],[3,'title']])
Z([3,'title'])
Z([a,[3,' '],[[7],[3,'title']],[3,' ']])
Z(z[2])
Z([3,'close-btn'])
Z([3,'https://p0.meituan.net/travelcube/5929a27f26cbad6d3750eb46db8907fb4076.png'])
Z([3,'safe-area'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_6=true;
var x=['./train/components/half-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_6_1()
var oTC=_mz(z,'view',['catch:touchmove',0,'class',1],[],e,s,gg)
var cUC=_mz(z,'view',['catch:tap',2,'class',1,'hidden',2],[],e,s,gg)
_(oTC,cUC)
var oVC=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,7,e,s,gg)){lWC.wxVkey=1
var aXC=_n('view')
_rz(z,aXC,'class',8,e,s,gg)
var tYC=_oz(z,9,e,s,gg)
_(aXC,tYC)
var eZC=_mz(z,'image',['bindtap',10,'class',1,'src',2],[],e,s,gg)
_(aXC,eZC)
_(lWC,aXC)
}
var b1C=_n('view')
var o2C=_n('slot')
_(b1C,o2C)
_(oVC,b1C)
var x3C=_n('view')
_rz(z,x3C,'class',13,e,s,gg)
_(oVC,x3C)
lWC.wxXCkey=1
lWC.wxXCkey=3
_(oTC,oVC)
_(r,oTC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/half-modal/index.wxml'] = [$gwx97_XC_6, './train/components/half-modal/index.wxml'];else __wxAppCode__['train/components/half-modal/index.wxml'] = $gwx97_XC_6( './train/components/half-modal/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/components/half-modal/index.wxss'] = setCssToHead([".",[1],"half-modal{height:0;position:relative;width:0}\n.",[1],"half-modal \x3e .",[1],"mask{background:#000;height:100%;left:0;opacity:.6;position:fixed;top:0;width:100%;z-index:104}\n.",[1],"half-modal-content{background:#fff;border-top-left-radius:",[0,24],";border-top-right-radius:",[0,24],";box-sizing:border-box;font-family:PingFangSC-Regular;left:0;max-height:75%;padding-bottom:",[0,10],";position:fixed;top:100%;transition:transform .3s;width:100%;z-index:105}\n.",[1],"half-modal-content \x3e .",[1],"title{border-top-left-radius:",[0,42],";border-top-right-radius:",[0,42],";color:rgba(0,0,0,.84);font-family:PingFangSC-Medium;font-size:",[0,34],";height:",[0,96],";line-height:",[0,96],";text-align:center}\n.",[1],"half-modal-content \x3e .",[1],"title \x3e .",[1],"close-btn{height:",[0,48],";position:absolute;right:",[0,30],";top:",[0,24],";width:",[0,48],"}\n.",[1],"half-modal.",[1],"show \x3e .",[1],"half-modal-content{transform:translate3d(0,-100%,0)}\n.",[1],"half-modal \x3e .",[1],"half-modal-content \x3e .",[1],"safe-area{height:0;height:calc(constant(safe-area-inset-bottom) / 2);height:calc(env(safe-area-inset-bottom) / 2)}\n",],undefined,{path:"./train/components/half-modal/index.wxss"});
}$gwx97_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_7 || [];
function gz$gwx97_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loading'])
Z([[2,'!'],[[7],[3,'isLoaded']]])
Z([3,'loading-image'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_7=true;
var x=['./train/components/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_7_1()
var f5C=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var c6C=_n('view')
_rz(z,c6C,'class',2,e,s,gg)
_(f5C,c6C)
_(r,f5C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/loading/index.wxml'] = [$gwx97_XC_7, './train/components/loading/index.wxml'];else __wxAppCode__['train/components/loading/index.wxml'] = $gwx97_XC_7( './train/components/loading/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/components/loading/index.wxss'] = setCssToHead([".",[1],"mask-loading{background:#000;height:100%;left:0;opacity:.5;position:fixed;top:0;width:100%;z-index:100}\n.",[1],"loading{background:#fff;border-radius:",[0,24],";height:",[0,180],";left:50%;margin:",[0,-90]," 0 0 ",[0,-90],";opacity:.9;position:absolute;top:50%;width:",[0,180],";z-index:101}\n.",[1],"loading .",[1],"loading-image{animation-duration:1.56s;animation-iteration-count:infinite;animation-name:list-loading;animation-timing-function:steps(38);background-image:url(\x22https://p0.meituan.net/codeman/de9bdaed8fa7da02b519435b0cb72d2223308.png\x22);background-repeat:no-repeat;background-size:cover;display:block;height:",[0,108],";margin:",[0,36]," auto;width:",[0,108],"}\n@keyframes list-loading{0%{background-position:0}\n100%{background-position:100%}\n}",],undefined,{path:"./train/components/loading/index.wxss"});
}$gwx97_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_8 || [];
function gz$gwx97_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'paperInfoConfirm']],[3,'isShowModal']])
Z([3,'paper-info-confirm'])
Z([3,'modal-content'])
Z([3,'train-icon'])
Z([3,'https://p0.meituan.net/travelcube/eca501622d67256a6b18cc7247df419d5665.png'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'paperInfoConfirm']],[3,'title']]])
Z([3,'info-container'])
Z([3,'疫情期间外出不便，建议您再次核对车票信息：'])
Z([a,[3,'1. '],[[6],[[7],[3,'paperInfoConfirm']],[3,'trainInfoData']],[3,' ']])
Z([a,[3,'2. '],[[6],[[7],[3,'paperInfoConfirm']],[3,'dateInfo']]])
Z([a,[3,'3. '],[[6],[[7],[3,'paperInfoConfirm']],[3,'passengersInfo']]])
Z([3,'button-container'])
Z([3,'showPaperInfoConfirmHandler'])
Z([3,'default-button cancel-button'])
Z([3,'返回修改'])
Z([3,'gotoSubmitOrderHandler'])
Z([3,'default-button submit-button'])
Z([a,[[2,'?:'],[[6],[[7],[3,'paperInfoConfirm']],[3,'hasStudent']],[1,'购买成人票'],[1,'继续提交']]])
Z(z[13])
Z([3,'noop'])
Z([3,'paper-info-confirm-mask'])
Z([[2,'!'],[[6],[[7],[3,'paperInfoConfirm']],[3,'isShowModal']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_8=true;
var x=['./train/components/paper-info-confirm/paper-info-confirm.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_8_1()
var o8C=_n('view')
var c9C=_v()
_(o8C,c9C)
if(_oz(z,0,e,s,gg)){c9C.wxVkey=1
var o0C=_n('view')
_rz(z,o0C,'class',1,e,s,gg)
var lAD=_n('view')
_rz(z,lAD,'class',2,e,s,gg)
var aBD=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(lAD,aBD)
var tCD=_n('text')
_rz(z,tCD,'class',5,e,s,gg)
var eDD=_oz(z,6,e,s,gg)
_(tCD,eDD)
_(lAD,tCD)
var bED=_n('view')
_rz(z,bED,'class',7,e,s,gg)
var oFD=_n('text')
var xGD=_oz(z,8,e,s,gg)
_(oFD,xGD)
_(bED,oFD)
var oHD=_n('text')
var fID=_oz(z,9,e,s,gg)
_(oHD,fID)
_(bED,oHD)
var cJD=_n('text')
var hKD=_oz(z,10,e,s,gg)
_(cJD,hKD)
_(bED,cJD)
var oLD=_n('text')
var cMD=_oz(z,11,e,s,gg)
_(oLD,cMD)
_(bED,oLD)
_(lAD,bED)
var oND=_n('view')
_rz(z,oND,'class',12,e,s,gg)
var lOD=_mz(z,'view',['bindtap',13,'class',1],[],e,s,gg)
var aPD=_n('text')
var tQD=_oz(z,15,e,s,gg)
_(aPD,tQD)
_(lOD,aPD)
_(oND,lOD)
var eRD=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
var bSD=_n('text')
var oTD=_oz(z,18,e,s,gg)
_(bSD,oTD)
_(eRD,bSD)
_(oND,eRD)
_(lAD,oND)
_(o0C,lAD)
_(c9C,o0C)
}
var xUD=_mz(z,'view',['bindtap',19,'catch:touchmove',1,'class',2,'hidden',3],[],e,s,gg)
_(o8C,xUD)
c9C.wxXCkey=1
c9C.wxXCkey=3
_(r,o8C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/paper-info-confirm/paper-info-confirm.wxml'] = [$gwx97_XC_8, './train/components/paper-info-confirm/paper-info-confirm.wxml'];else __wxAppCode__['train/components/paper-info-confirm/paper-info-confirm.wxml'] = $gwx97_XC_8( './train/components/paper-info-confirm/paper-info-confirm.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/components/paper-info-confirm/paper-info-confirm.wxss'] = setCssToHead([".",[1],"paper-info-confirm{bottom:0;left:0;position:fixed;width:100%;z-index:103}\n.",[1],"paper-info-confirm-mask{background:#000;height:100%;left:0;opacity:.5;position:fixed;top:0;width:100%;z-index:102}\n.",[1],"paper-info-confirm .",[1],"modal-content{align-items:center;background:#fff;border-top-left-radius:",[0,24],";border-top-right-radius:",[0,24],";bottom:",[0,0],";display:flex;flex-direction:column;left:0;padding:",[0,90]," ",[0,36]," ",[0,68],";position:fixed;right:0;transition:all .25s ease-in-out}\n.",[1],"paper-info-confirm .",[1],"modal-content .",[1],"train-icon{height:",[0,156],";position:absolute;top:",[0,-78],";width:",[0,156],"}\n.",[1],"paper-info-confirm .",[1],"modal-content .",[1],"title{color:rgba(0,0,0,.84);font-family:PingFangSC-Medium;font-size:",[0,32],";font-weight:500;line-height:",[0,45],"}\n.",[1],"paper-info-confirm .",[1],"modal-content .",[1],"info-container{background-color:#fafafa;border-radius:",[0,24],";box-sizing:border-box;margin:",[0,24]," ",[0,36]," 0;padding:",[0,24]," ",[0,36],";width:100%}\n.",[1],"paper-info-confirm .",[1],"modal-content .",[1],"info-container wx-text{color:#666;display:block;font-size:",[0,28],";line-height:",[0,36],";padding-bottom:",[0,3],"}\n.",[1],"paper-info-confirm .",[1],"modal-content .",[1],"button-container{align-items:center;display:flex;flex-direction:row;justify-content:space-between;padding-top:",[0,72],";width:100%}\n.",[1],"paper-info-confirm .",[1],"modal-content .",[1],"button-container .",[1],"default-button{align-items:center;border-radius:",[0,48],";display:flex;flex:1;justify-content:center;padding:",[0,24]," 0}\n.",[1],"paper-info-confirm .",[1],"modal-content .",[1],"button-container .",[1],"default-button wx-text{color:#000;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;line-height:",[0,42],"}\n.",[1],"paper-info-confirm .",[1],"modal-content .",[1],"button-container .",[1],"cancel-button{background:rgba(0,0,0,.06);margin-right:",[0,18],"}\n.",[1],"paper-info-confirm .",[1],"modal-content .",[1],"button-container .",[1],"submit-button{background-image:linear-gradient(135deg,#ffd100,#ffc60c)}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/components/paper-info-confirm/paper-info-confirm.wxss:1:1405)",{path:"./train/components/paper-info-confirm/paper-info-confirm.wxss"});
}$gwx97_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_9 || [];
function gz$gwx97_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pay-detail'])
Z([a,[3,'order-info '],[[2,'?:'],[[6],[[7],[3,'payDetail']],[3,'isShowPayDetal']],[1,''],[1,'pay-detail-list-animation']]])
Z([3,'order-info-title'])
Z([3,'价格明细'])
Z([3,'order-info-item'])
Z([[2,'!'],[[6],[[7],[3,'payDetail']],[3,'isShowPayDetal']]])
Z([3,'order-info-item-title'])
Z([3,'火车票'])
Z([3,'adult'])
Z([[6],[[7],[3,'payDetail']],[3,'adults']])
Z([3,'unique'])
Z([3,'detail-item'])
Z([3,'detail-label'])
Z([a,[[6],[[7],[3,'adult']],[3,'typeName']],[3,'(成人票)']])
Z([3,'detail-info'])
Z([a,[3,'¥'],[[6],[[7],[3,'adult']],[3,'price']]])
Z([3,'expression'])
Z([3,'x'])
Z([a,[[6],[[7],[3,'adult']],[3,'num']],[3,'张']])
Z([3,'student'])
Z([[6],[[7],[3,'payDetail']],[3,'students']])
Z(z[10])
Z(z[11])
Z(z[12])
Z([a,[[6],[[7],[3,'student']],[3,'typeName']],[3,'(学生票)']])
Z(z[14])
Z([a,z[15][1],[[6],[[7],[3,'student']],[3,'price']]])
Z(z[16])
Z(z[17])
Z([a,[[6],[[7],[3,'student']],[3,'num']],z[18][2]])
Z([3,'child'])
Z([[6],[[7],[3,'payDetail']],[3,'childs']])
Z(z[10])
Z(z[11])
Z(z[12])
Z([a,[[6],[[7],[3,'child']],[3,'typeName']],[3,'(儿童票)']])
Z(z[14])
Z([a,z[15][1],[[6],[[7],[3,'child']],[3,'price']]])
Z(z[16])
Z(z[17])
Z([a,[[6],[[7],[3,'child']],[3,'num']],z[18][2]])
Z([[2,'>'],[[6],[[6],[[7],[3,'payDetail']],[3,'seriveFeeList']],[3,'length']],[1,0]])
Z([3,'order-info-item hair-top'])
Z(z[6])
Z([3,'附加服务'])
Z([3,'index'])
Z([3,'service'])
Z([[6],[[7],[3,'payDetail']],[3,'seriveFeeList']])
Z(z[45])
Z(z[11])
Z([[7],[3,'index']])
Z([[7],[3,'service']])
Z(z[12])
Z([a,[[6],[[7],[3,'service']],[3,'title']]])
Z(z[14])
Z([a,z[15][1],[[6],[[7],[3,'service']],[3,'price']],[3,' x '],[[6],[[7],[3,'service']],[3,'count']],[3,'人']])
Z(z[42])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'orderCoupon']],[3,'is_promotion']]],[[2,'!'],[[6],[[7],[3,'orderCoupon']],[3,'promotion']]]])
Z(z[6])
Z([3,'抵扣'])
Z([[6],[[7],[3,'orderCoupon']],[3,'is_promotion']])
Z(z[11])
Z(z[12])
Z([a,[[2,'||'],[[7],[3,'payDetailText']],[[6],[[7],[3,'orderCoupon']],[3,'promotion_title']]]])
Z(z[14])
Z([a,[3,'- ¥'],[[6],[[7],[3,'orderCoupon']],[3,'promotion_money']]])
Z([3,'pay-detail-opr'])
Z([3,'showPayDetailHandler'])
Z([a,[3,'total-price '],[[2,'?:'],[[6],[[7],[3,'payDetail']],[3,'isShowPayDetal']],[1,'cell-link-down'],[1,'cell-link-up']]])
Z([a,[3,'total-price-holder '],[[2,'?:'],[[6],[[7],[3,'orderCoupon']],[3,'is_promotion']],[1,'total-price-shrink'],[1,'']]])
Z([3,'price-num'])
Z([3,' ¥'])
Z([3,'price-num-lg'])
Z([a,[[7],[3,'orderPrice']]])
Z([[2,'!'],[[6],[[7],[3,'orderCoupon']],[3,'is_promotion']]])
Z([a,[3,'已优惠 ¥'],z[65][2]])
Z([3,'pay-detail-opr-dec'])
Z([3,'明细'])
Z([3,'submitOrderHandler'])
Z([3,'submit-btn'])
Z([a,[[6],[[7],[3,'payDetail']],[3,'payBtn']]])
Z(z[67])
Z([3,'noop'])
Z([3,'pay-detail-mask'])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_9=true;
var x=['./train/components/pay-detail/pay-detail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_9_1()
var fWD=_n('view')
var cXD=_n('view')
_rz(z,cXD,'class',0,e,s,gg)
var hYD=_n('view')
_rz(z,hYD,'class',1,e,s,gg)
var c1D=_n('view')
_rz(z,c1D,'class',2,e,s,gg)
var o2D=_n('text')
var l3D=_oz(z,3,e,s,gg)
_(o2D,l3D)
_(c1D,o2D)
_(hYD,c1D)
var a4D=_mz(z,'view',['class',4,'hidden',1],[],e,s,gg)
var t5D=_n('text')
_rz(z,t5D,'class',6,e,s,gg)
var e6D=_oz(z,7,e,s,gg)
_(t5D,e6D)
_(a4D,t5D)
var b7D=_v()
_(a4D,b7D)
var o8D=function(o0D,x9D,fAE,gg){
var hCE=_n('view')
_rz(z,hCE,'class',11,o0D,x9D,gg)
var oDE=_n('view')
_rz(z,oDE,'class',12,o0D,x9D,gg)
var cEE=_oz(z,13,o0D,x9D,gg)
_(oDE,cEE)
_(hCE,oDE)
var oFE=_n('view')
_rz(z,oFE,'class',14,o0D,x9D,gg)
var lGE=_oz(z,15,o0D,x9D,gg)
_(oFE,lGE)
var aHE=_n('text')
_rz(z,aHE,'class',16,o0D,x9D,gg)
var tIE=_oz(z,17,o0D,x9D,gg)
_(aHE,tIE)
_(oFE,aHE)
var eJE=_oz(z,18,o0D,x9D,gg)
_(oFE,eJE)
_(hCE,oFE)
_(fAE,hCE)
return fAE
}
b7D.wxXCkey=2
_2z(z,9,o8D,e,s,gg,b7D,'adult','index','unique')
var bKE=_v()
_(a4D,bKE)
var oLE=function(oNE,xME,fOE,gg){
var hQE=_n('view')
_rz(z,hQE,'class',22,oNE,xME,gg)
var oRE=_n('view')
_rz(z,oRE,'class',23,oNE,xME,gg)
var cSE=_oz(z,24,oNE,xME,gg)
_(oRE,cSE)
_(hQE,oRE)
var oTE=_n('view')
_rz(z,oTE,'class',25,oNE,xME,gg)
var lUE=_oz(z,26,oNE,xME,gg)
_(oTE,lUE)
var aVE=_n('text')
_rz(z,aVE,'class',27,oNE,xME,gg)
var tWE=_oz(z,28,oNE,xME,gg)
_(aVE,tWE)
_(oTE,aVE)
var eXE=_oz(z,29,oNE,xME,gg)
_(oTE,eXE)
_(hQE,oTE)
_(fOE,hQE)
return fOE
}
bKE.wxXCkey=2
_2z(z,20,oLE,e,s,gg,bKE,'student','index','unique')
var bYE=_v()
_(a4D,bYE)
var oZE=function(o2E,x1E,f3E,gg){
var h5E=_n('view')
_rz(z,h5E,'class',33,o2E,x1E,gg)
var o6E=_n('view')
_rz(z,o6E,'class',34,o2E,x1E,gg)
var c7E=_oz(z,35,o2E,x1E,gg)
_(o6E,c7E)
_(h5E,o6E)
var o8E=_n('view')
_rz(z,o8E,'class',36,o2E,x1E,gg)
var l9E=_oz(z,37,o2E,x1E,gg)
_(o8E,l9E)
var a0E=_n('text')
_rz(z,a0E,'class',38,o2E,x1E,gg)
var tAF=_oz(z,39,o2E,x1E,gg)
_(a0E,tAF)
_(o8E,a0E)
var eBF=_oz(z,40,o2E,x1E,gg)
_(o8E,eBF)
_(h5E,o8E)
_(f3E,h5E)
return f3E
}
bYE.wxXCkey=2
_2z(z,31,oZE,e,s,gg,bYE,'child','index','unique')
_(hYD,a4D)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,41,e,s,gg)){oZD.wxVkey=1
var bCF=_n('view')
_rz(z,bCF,'class',42,e,s,gg)
var oDF=_n('text')
_rz(z,oDF,'class',43,e,s,gg)
var xEF=_oz(z,44,e,s,gg)
_(oDF,xEF)
_(bCF,oDF)
var oFF=_v()
_(bCF,oFF)
var fGF=function(hIF,cHF,oJF,gg){
var oLF=_mz(z,'view',['class',49,'data-index',1,'data-service',2],[],hIF,cHF,gg)
var lMF=_n('view')
_rz(z,lMF,'class',52,hIF,cHF,gg)
var aNF=_oz(z,53,hIF,cHF,gg)
_(lMF,aNF)
_(oLF,lMF)
var tOF=_n('view')
_rz(z,tOF,'class',54,hIF,cHF,gg)
var ePF=_oz(z,55,hIF,cHF,gg)
_(tOF,ePF)
_(oLF,tOF)
_(oJF,oLF)
return oJF
}
oFF.wxXCkey=2
_2z(z,47,fGF,e,s,gg,oFF,'service','index','index')
_(oZD,bCF)
}
var bQF=_mz(z,'view',['class',56,'hidden',1],[],e,s,gg)
var xSF=_n('text')
_rz(z,xSF,'class',58,e,s,gg)
var oTF=_oz(z,59,e,s,gg)
_(xSF,oTF)
_(bQF,xSF)
var oRF=_v()
_(bQF,oRF)
if(_oz(z,60,e,s,gg)){oRF.wxVkey=1
var fUF=_n('view')
_rz(z,fUF,'class',61,e,s,gg)
var cVF=_n('view')
_rz(z,cVF,'class',62,e,s,gg)
var hWF=_oz(z,63,e,s,gg)
_(cVF,hWF)
_(fUF,cVF)
var oXF=_n('view')
_rz(z,oXF,'class',64,e,s,gg)
var cYF=_oz(z,65,e,s,gg)
_(oXF,cYF)
_(fUF,oXF)
_(oRF,fUF)
}
oRF.wxXCkey=1
_(hYD,bQF)
oZD.wxXCkey=1
_(cXD,hYD)
var oZF=_n('view')
_rz(z,oZF,'class',66,e,s,gg)
var l1F=_mz(z,'view',['bindtap',67,'class',1],[],e,s,gg)
var a2F=_n('view')
_rz(z,a2F,'class',69,e,s,gg)
var t3F=_n('view')
_rz(z,t3F,'class',70,e,s,gg)
var e4F=_oz(z,71,e,s,gg)
_(t3F,e4F)
var b5F=_n('text')
_rz(z,b5F,'class',72,e,s,gg)
var o6F=_oz(z,73,e,s,gg)
_(b5F,o6F)
_(t3F,b5F)
_(a2F,t3F)
var x7F=_n('text')
_rz(z,x7F,'hidden',74,e,s,gg)
var o8F=_oz(z,75,e,s,gg)
_(x7F,o8F)
_(a2F,x7F)
_(l1F,a2F)
var f9F=_n('text')
_rz(z,f9F,'class',76,e,s,gg)
var c0F=_oz(z,77,e,s,gg)
_(f9F,c0F)
_(l1F,f9F)
_(oZF,l1F)
var hAG=_mz(z,'view',['bindtap',78,'class',1],[],e,s,gg)
var oBG=_oz(z,80,e,s,gg)
_(hAG,oBG)
_(oZF,hAG)
_(cXD,oZF)
_(fWD,cXD)
var cCG=_mz(z,'view',['bindtap',81,'catch:touchmove',1,'class',2,'hidden',3],[],e,s,gg)
_(fWD,cCG)
_(r,fWD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/pay-detail/pay-detail.wxml'] = [$gwx97_XC_9, './train/components/pay-detail/pay-detail.wxml'];else __wxAppCode__['train/components/pay-detail/pay-detail.wxml'] = $gwx97_XC_9( './train/components/pay-detail/pay-detail.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/components/pay-detail/pay-detail.wxss'] = setCssToHead([".",[1],"pay-detail{bottom:0;left:0;position:fixed;width:100%;z-index:103}\n.",[1],"pay-detail .",[1],"order-info{background:#fff;border-top-left-radius:",[0,24],";border-top-right-radius:",[0,24],";bottom:",[0,96],";color:#888;font-size:",[0,26],";left:0;padding-bottom:",[0,24],";padding-top:",[0,28],";position:fixed;right:0;transition:all .25s ease-in-out}\n.",[1],"pay-detail .",[1],"order-info .",[1],"order-info-title{color:#202020;font-family:PingFangSC-Semibold;font-size:",[0,32],";font-weight:600;line-height:",[0,40],";padding-bottom:",[0,64],";text-align:center}\n.",[1],"pay-detail .",[1],"order-info .",[1],"order-info-item{padding:",[0,24],";position:relative}\n.",[1],"pay-detail .",[1],"order-info .",[1],"order-info-item .",[1],"order-info-item-title{color:#222;font-family:PingFangSC-Medium;font-size:",[0,32],";font-weight:500}\n.",[1],"pay-detail .",[1],"order-info .",[1],"order-info-item .",[1],"detail-item{display:flex}\n.",[1],"pay-detail .",[1],"order-info .",[1],"order-info-item .",[1],"detail-item:not(:first-child){margin-top:",[0,20],"}\n.",[1],"pay-detail .",[1],"order-info .",[1],"order-info-item .",[1],"detail-item .",[1],"detail-label{flex:1}\n.",[1],"pay-detail .",[1],"order-info .",[1],"order-info-item .",[1],"detail-item .",[1],"detail-info{flex:1;text-align:right}\n.",[1],"pay-detail .",[1],"order-info .",[1],"order-info-item .",[1],"detail-item .",[1],"detail-info .",[1],"expression{margin:0 ",[0,12],"}\n.",[1],"pay-detail .",[1],"pay-detail-opr{display:flex;height:",[0,96],";line-height:",[0,96],";position:relative;z-index:103}\n.",[1],"pay-detail .",[1],"pay-detail-opr .",[1],"cell-link-up:after{transform:translateY(-75%) rotate(-135deg)}\n.",[1],"pay-detail .",[1],"pay-detail-opr .",[1],"cell-link-down:after{transform:translateY(-75%) rotate(45deg)}\n.",[1],"pay-detail .",[1],"pay-detail-opr .",[1],"submit-btn{background:#f24e4c;color:#fff;flex:1;text-align:center}\n.",[1],"pay-detail-mask{background:#000;height:100%;left:0;opacity:.5;position:fixed;top:0;width:100%;z-index:102}\n.",[1],"pay-detail-list-animation{transform:translate(0,100%);z-index:102}\n.",[1],"total-price-holder{flex:1;padding-left:",[0,32],"}\n.",[1],"total-price-shrink{line-height:1.1;padding-top:",[0,12],"}\n.",[1],"total-price{background:#fff;border-top:",[0,1]," solid #eee;color:#b2b2b2;display:flex;flex:1;font-size:",[0,26],";position:relative}\n.",[1],"total-price .",[1],"price-num{color:#ff7710;font-weight:700}\n.",[1],"total-price .",[1],"price-num-lg{font-size:",[0,40],"}\n.",[1],"total-price:after{border-bottom:",[0,2]," solid #b2b2b2;border-right:",[0,2]," solid #b2b2b2;content:\x22\x22;height:",[0,16],";position:absolute;right:",[0,24],";top:50%;transform:translateY(-75%) rotate(-45deg);transform-origin:75% 75%;transition-duration:.3s;width:",[0,16],"}\n.",[1],"total-price .",[1],"pay-detail-opr-dec{font-size:",[0,24],";font-weight:400;margin-right:",[0,52],"}\n",],undefined,{path:"./train/components/pay-detail/pay-detail.wxss"});
}$gwx97_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_10 || [];
function gz$gwx97_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'slider-wrapper '],[[2,'?:'],[[7],[3,'thumbIsActive']],[1,'active'],[1,'']]])
Z([3,'track'])
Z(z[1])
Z([a,[3,'backgroundColor: '],[[7],[3,'backgroundColor']]])
Z([3,'value-track'])
Z([a,[3,'width:'],[[7],[3,'trackWidth']],[3,'px']])
Z([3,'handleThumbTouchEnd'])
Z([3,'handletThumbTouchMove'])
Z([3,'handleThumbTouchStart'])
Z([3,'thumb'])
Z([a,[3,'transform: translateX('],z[5][2],[3,'px)']])
Z([3,'thumb-triangle left'])
Z([3,'thumb-vertical-line'])
Z([3,'thumb-triangle right'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_10=true;
var x=['./train/components/slider/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_10_1()
var lEG=_n('view')
_rz(z,lEG,'class',0,e,s,gg)
var aFG=_mz(z,'view',['class',1,'id',1,'style',2],[],e,s,gg)
_(lEG,aFG)
var tGG=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
_(lEG,tGG)
var eHG=_mz(z,'view',['bind:touchend',6,'bind:touchmove',1,'capture-bind:touchstart',2,'class',3,'style',4],[],e,s,gg)
var bIG=_n('view')
_rz(z,bIG,'class',11,e,s,gg)
_(eHG,bIG)
var oJG=_n('view')
_rz(z,oJG,'class',12,e,s,gg)
_(eHG,oJG)
var xKG=_n('view')
_rz(z,xKG,'class',13,e,s,gg)
_(eHG,xKG)
_(lEG,eHG)
_(r,lEG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/slider/index.wxml'] = [$gwx97_XC_10, './train/components/slider/index.wxml'];else __wxAppCode__['train/components/slider/index.wxml'] = $gwx97_XC_10( './train/components/slider/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/components/slider/index.wxss'] = setCssToHead([".",[1],"slider-wrapper{border-radius:",[0,12],";flex:1;height:",[0,44],";margin:0 ",[0,22],";min-width:0;padding:",[0,16]," 0;position:relative}\n.",[1],"slider-wrapper,.",[1],"slider-wrapper wx-view{box-sizing:border-box}\n.",[1],"slider-wrapper \x3e .",[1],"track{background:#e6e6e6;border-radius:inherit;box-shadow:inset 0 0 ",[0,4]," 0 hsla(0,0%,86%,.5);height:",[0,12],";width:100%}\n.",[1],"slider-wrapper \x3e .",[1],"value-track{background-image:linear-gradient(90deg,#ffd954,#ffac5d 98%);border-radius:inherit;box-shadow:0 0 0 0 #ffd7b2,inset 0 -2px 4px 0 #ffb062;height:",[0,12],";left:0;margin-top:",[0,-6],";position:absolute;top:50%;transition:width .3s;width:0}\n.",[1],"slider-wrapper \x3e .",[1],"thumb{background:#fff;border:",[0,2]," solid #e6e6e6;border-radius:50%;height:",[0,44],";left:0;margin-left:",[0,-22],";margin-top:",[0,-22],";position:absolute;top:50%;transition:transform .3s;width:",[0,44],"}\n.",[1],"slider-wrapper.",[1],"active \x3e .",[1],"thumb,.",[1],"slider-wrapper.",[1],"active \x3e .",[1],"value-track{transition:unset}\n.",[1],"thumb-vertical-line{background-color:#e5e5e5;height:",[0,22],";left:50%;position:absolute;top:50%;transform:translate3d(-50%,-50%,0);width:",[0,1],"}\n.",[1],"thumb-triangle{border-bottom:",[0,8]," solid transparent;border-top:",[0,8]," solid transparent;height:0;position:absolute;top:50%;transform:translateY(-50%);transition:all .3s ease;width:0}\n.",[1],"thumb-triangle.",[1],"left{border-right:",[0,8]," solid #ff9a14;left:",[0,8],"}\n.",[1],"thumb-triangle.",[1],"right{border-left:",[0,8]," solid #ff9a14;right:",[0,8],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/components/slider/index.wxss:1:150)",{path:"./train/components/slider/index.wxss"});
}$gwx97_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_11 || [];
function gz$gwx97_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'timeTable']],[3,'isShow']])
Z([3,'time-table'])
Z([3,'content'])
Z([3,'()\x3d\x3e{}'])
Z([3,'time-table-title'])
Z([a,[[6],[[7],[3,'timeTable']],[3,'train_code']],[3,'时刻表']])
Z(z[3])
Z([3,'time-table-head'])
Z([3,'head-item'])
Z([3,'站次'])
Z(z[8])
Z([3,'车站'])
Z(z[8])
Z([3,'到达'])
Z(z[8])
Z([3,'发车'])
Z(z[8])
Z([3,'停留'])
Z([3,'time-table-content'])
Z([3,'index'])
Z([3,'tableItem'])
Z([[6],[[7],[3,'timeTable']],[3,'timeTable']])
Z([3,'unique'])
Z([a,[3,'time-table-station '],[[2,'?:'],[[6],[[7],[3,'tableItem']],[3,'isFromOrTo']],[1,'from-or-to'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'tableItem']],[3,'isOutStation']],[1,'out-station'],[1,'']]])
Z([3,'station-info'])
Z([a,[[2,'?:'],[[2,'<'],[[2,'+'],[[7],[3,'index']],[1,1]],[1,10]],[[2,'+'],[1,'0'],[[2,'+'],[[7],[3,'index']],[1,1]]],[[2,'+'],[[7],[3,'index']],[1,1]]]])
Z(z[24])
Z([a,[[6],[[7],[3,'tableItem']],[3,'station_name']]])
Z(z[24])
Z([a,[[6],[[7],[3,'tableItem']],[3,'arrive_time']]])
Z(z[24])
Z([a,[[6],[[7],[3,'tableItem']],[3,'start_time']]])
Z(z[24])
Z([a,[[6],[[7],[3,'tableItem']],[3,'stop_time']],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'tableItem']],[3,'stop_time']],[1,'----']],[1,''],[1,'分钟']]])
Z([3,'time-table-hidden'])
Z(z[3])
Z([3,'time-table-bottom'])
Z([3,'timeTableHandler'])
Z([3,'close-btn'])
Z([3,'https://p0.meituan.net/travelcube/6b552cca52dbc3cb27fd88c002eeaef8622.png@56w_56h_80q'])
Z(z[37])
Z(z[3])
Z([3,'time-table-mask'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_11=true;
var x=['./train/components/time-table/time-table.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_11_1()
var fMG=_v()
_(r,fMG)
if(_oz(z,0,e,s,gg)){fMG.wxVkey=1
var cNG=_n('view')
_rz(z,cNG,'class',1,e,s,gg)
var hOG=_n('view')
_rz(z,hOG,'class',2,e,s,gg)
var oPG=_mz(z,'view',['catchtouchmove',3,'class',1],[],e,s,gg)
var cQG=_oz(z,5,e,s,gg)
_(oPG,cQG)
_(hOG,oPG)
var oRG=_mz(z,'view',['catchtouchmove',6,'class',1],[],e,s,gg)
var lSG=_n('view')
_rz(z,lSG,'class',8,e,s,gg)
var aTG=_oz(z,9,e,s,gg)
_(lSG,aTG)
_(oRG,lSG)
var tUG=_n('view')
_rz(z,tUG,'class',10,e,s,gg)
var eVG=_oz(z,11,e,s,gg)
_(tUG,eVG)
_(oRG,tUG)
var bWG=_n('view')
_rz(z,bWG,'class',12,e,s,gg)
var oXG=_oz(z,13,e,s,gg)
_(bWG,oXG)
_(oRG,bWG)
var xYG=_n('view')
_rz(z,xYG,'class',14,e,s,gg)
var oZG=_oz(z,15,e,s,gg)
_(xYG,oZG)
_(oRG,xYG)
var f1G=_n('view')
_rz(z,f1G,'class',16,e,s,gg)
var c2G=_oz(z,17,e,s,gg)
_(f1G,c2G)
_(oRG,f1G)
_(hOG,oRG)
var h3G=_n('view')
_rz(z,h3G,'class',18,e,s,gg)
var o4G=_v()
_(h3G,o4G)
var c5G=function(l7G,o6G,a8G,gg){
var e0G=_n('view')
_rz(z,e0G,'class',23,l7G,o6G,gg)
var bAH=_n('view')
_rz(z,bAH,'class',24,l7G,o6G,gg)
var oBH=_oz(z,25,l7G,o6G,gg)
_(bAH,oBH)
_(e0G,bAH)
var xCH=_n('view')
_rz(z,xCH,'class',26,l7G,o6G,gg)
var oDH=_oz(z,27,l7G,o6G,gg)
_(xCH,oDH)
_(e0G,xCH)
var fEH=_n('view')
_rz(z,fEH,'class',28,l7G,o6G,gg)
var cFH=_oz(z,29,l7G,o6G,gg)
_(fEH,cFH)
_(e0G,fEH)
var hGH=_n('view')
_rz(z,hGH,'class',30,l7G,o6G,gg)
var oHH=_oz(z,31,l7G,o6G,gg)
_(hGH,oHH)
_(e0G,hGH)
var cIH=_n('view')
_rz(z,cIH,'class',32,l7G,o6G,gg)
var oJH=_oz(z,33,l7G,o6G,gg)
_(cIH,oJH)
_(e0G,cIH)
_(a8G,e0G)
return a8G
}
o4G.wxXCkey=2
_2z(z,21,c5G,e,s,gg,o4G,'tableItem','index','unique')
var lKH=_n('view')
_rz(z,lKH,'class',34,e,s,gg)
_(h3G,lKH)
_(hOG,h3G)
var aLH=_mz(z,'view',['catchtouchmove',35,'class',1],[],e,s,gg)
_(hOG,aLH)
var tMH=_mz(z,'image',['bindtap',37,'class',1,'src',2],[],e,s,gg)
_(hOG,tMH)
_(cNG,hOG)
var eNH=_mz(z,'view',['bindtap',40,'catchtouchmove',1,'class',2],[],e,s,gg)
_(cNG,eNH)
_(fMG,cNG)
}
fMG.wxXCkey=1
fMG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/time-table/time-table.wxml'] = [$gwx97_XC_11, './train/components/time-table/time-table.wxml'];else __wxAppCode__['train/components/time-table/time-table.wxml'] = $gwx97_XC_11( './train/components/time-table/time-table.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/components/time-table/time-table.wxss'] = setCssToHead([".",[1],"checkbox-s{background:#fff;border:",[0,1]," solid #f24e4c;border-radius:",[0,4],";box-sizing:border-box;display:inline-block;height:",[0,30],";position:relative;width:",[0,30],"}\n.",[1],"checkbox-s:after{border-bottom:",[0,1]," solid #f24e4c;border-left:",[0,1]," solid #f24e4c;content:\x22\x22;display:inline-block;height:25%;left:0;position:absolute;top:0;transform:translate(50%,95%) rotate(-45deg);width:50%}\n.",[1],"checkbox-u-s{background:#fff;border:",[0,2]," solid #ccc;border-radius:",[0,4],";height:",[0,30],";width:",[0,30],"}\n.",[1],"checkbox-s-bg,.",[1],"checkbox-u-s{box-sizing:border-box;display:inline-block;position:relative}\n.",[1],"checkbox-s-bg{background:#f24e4c;border:",[0,1]," solid #fff;border-radius:",[0,6],";height:",[0,36],";width:",[0,36],"}\n.",[1],"checkbox-s-bg:after{border-bottom:",[0,1]," solid #fff;border-left:",[0,1]," solid #fff;content:\x22\x22;display:inline-block;height:25%;left:0;position:absolute;top:0;transform:translate(50%,95%) rotate(-45deg);width:50%}\n.",[1],"checkbox-u-s-bg{background:#fff}\n.",[1],"checkbox-no-s-bg,.",[1],"checkbox-u-s-bg{border:",[0,1]," solid #ccc;border-radius:",[0,4],";box-sizing:border-box;display:inline-block;height:",[0,36],";position:relative;width:",[0,36],"}\n.",[1],"checkbox-no-s-bg{background:#ddd}\n.",[1],"time-table{box-sizing:border-box;z-index:105}\n.",[1],"time-table,.",[1],"time-table .",[1],"time-table-mask{height:100%;left:0;position:fixed;top:0;width:100%}\n.",[1],"time-table .",[1],"time-table-mask{background:#000;opacity:.5;z-index:104}\n.",[1],"time-table .",[1],"content{background:#fff;border-radius:",[0,10],";height:",[0,792],";left:0;margin:",[0,-396]," ",[0,94]," 0;position:relative;top:50%;z-index:106}\n.",[1],"time-table .",[1],"content .",[1],"time-table-title{color:#000;font-size:",[0,34],";padding:",[0,48]," 0 ",[0,40],";text-align:center}\n.",[1],"time-table .",[1],"content .",[1],"time-table-head{border-bottom:",[0,1]," solid #e5e5e5;color:#353535;display:flex;font-size:",[0,24],";font-weight:700;padding-bottom:",[0,16],"}\n.",[1],"time-table .",[1],"content .",[1],"time-table-head .",[1],"head-item{flex:1;text-align:center}\n.",[1],"time-table .",[1],"content .",[1],"time-table-content{-webkit-overflow-scrolling:touch;height:",[0,630],";overflow-y:scroll;width:100%}\n.",[1],"time-table .",[1],"content .",[1],"time-table-content .",[1],"time-table-station{color:#353535;display:flex;font-size:",[0,22],";margin:",[0,32]," 0}\n.",[1],"time-table .",[1],"content .",[1],"time-table-content .",[1],"time-table-station .",[1],"station-info{flex:1;text-align:center}\n.",[1],"time-table .",[1],"content .",[1],"time-table-content .",[1],"from-or-to{color:#f24e4c}\n.",[1],"time-table .",[1],"content .",[1],"time-table-content .",[1],"out-station{color:#b2b2b2}\n.",[1],"time-table .",[1],"content .",[1],"time-table-hidden{height:",[0,50],"}\n.",[1],"time-table .",[1],"content .",[1],"time-table-bottom{background:linear-gradient(180deg,hsla(0,0%,100%,0) 0,#fff 60%,#fff);border-radius:",[0,10],";height:",[0,96],";position:relative;top:",[0,-96],";width:100%}\n.",[1],"time-table .",[1],"content .",[1],"close-btn{display:block;height:",[0,56],";margin:0 auto;position:relative;top:",[0,-32],";width:",[0,56],";z-index:101}\n",],undefined,{path:"./train/components/time-table/time-table.wxss"});
}$gwx97_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_12 || [];
function gz$gwx97_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'content']])
Z([3,'noticeTipsHandler'])
Z([3,'t-tips'])
Z([a,[3,'background-color: '],[[7],[3,'backgroundColor']],[3,';']])
Z([3,'t-tips-icon'])
Z([[7],[3,'iconUrl']])
Z([a,[3,'color: '],[[7],[3,'color']],z[3][3]])
Z([a,[[7],[3,'content']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_12=true;
var x=['./train/components/tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_12_1()
var oPH=_v()
_(r,oPH)
if(_oz(z,0,e,s,gg)){oPH.wxVkey=1
var xQH=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var oRH=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(xQH,oRH)
var fSH=_n('text')
_rz(z,fSH,'style',6,e,s,gg)
var cTH=_oz(z,7,e,s,gg)
_(fSH,cTH)
_(xQH,fSH)
_(oPH,xQH)
}
oPH.wxXCkey=1
oPH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/tips/index.wxml'] = [$gwx97_XC_12, './train/components/tips/index.wxml'];else __wxAppCode__['train/components/tips/index.wxml'] = $gwx97_XC_12( './train/components/tips/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/components/tips/index.wxss'] = setCssToHead([".",[1],"t-tips{background:#fff0f0;display:flex;justify-items:center;padding:",[0,18]," ",[0,20],"}\n.",[1],"t-tips-icon{height:",[0,36],";margin-right:",[0,8],";width:",[0,36],"}\n.",[1],"t-tips wx-text{color:#b8605f;font-size:",[0,26],";letter-spacing:0;line-height:",[0,36],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/components/tips/index.wxss:1:146)",{path:"./train/components/tips/index.wxss"});
}$gwx97_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_13 || [];
function gz$gwx97_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-page'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_13=true;
var x=['./train/mp-pages/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_13_1()
var oVH=_n('view')
_rz(z,oVH,'class',0,e,s,gg)
_(r,oVH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/index/index.wxml'] = [$gwx97_XC_13, './train/mp-pages/pages/index/index.wxml'];else __wxAppCode__['train/mp-pages/pages/index/index.wxml'] = $gwx97_XC_13( './train/mp-pages/pages/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/mp-pages/pages/index/index.wxss'] = setCssToHead([".",[1],"empty-page{background-color:#fff;height:100vh;width:100vw}\n",],undefined,{path:"./train/mp-pages/pages/index/index.wxss"});
}$gwx97_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_14 || [];
function gz$gwx97_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-page'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_14=true;
var x=['./train/mp-pages/pages/login-12306/login-12306.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_14_1()
var oXH=_n('view')
_rz(z,oXH,'class',0,e,s,gg)
_(r,oXH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/login-12306/login-12306.wxml'] = [$gwx97_XC_14, './train/mp-pages/pages/login-12306/login-12306.wxml'];else __wxAppCode__['train/mp-pages/pages/login-12306/login-12306.wxml'] = $gwx97_XC_14( './train/mp-pages/pages/login-12306/login-12306.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/mp-pages/pages/login-12306/login-12306.wxss'] = setCssToHead([".",[1],"empty-page{background-color:#fff;height:100vh;width:100vw}\n",],undefined,{path:"./train/mp-pages/pages/login-12306/login-12306.wxss"});
}$gwx97_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_15 || [];
function gz$gwx97_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-page'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_15=true;
var x=['./train/mp-pages/pages/order-view/order-view.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_15_1()
var aZH=_n('view')
_rz(z,aZH,'class',0,e,s,gg)
_(r,aZH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/order-view/order-view.wxml'] = [$gwx97_XC_15, './train/mp-pages/pages/order-view/order-view.wxml'];else __wxAppCode__['train/mp-pages/pages/order-view/order-view.wxml'] = $gwx97_XC_15( './train/mp-pages/pages/order-view/order-view.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/mp-pages/pages/order-view/order-view.wxss'] = setCssToHead([".",[1],"empty-page{background-color:#fff;height:100vh;width:100vw}\n",],undefined,{path:"./train/mp-pages/pages/order-view/order-view.wxss"});
}$gwx97_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_16 || [];
function gz$gwx97_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-page'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_16=true;
var x=['./train/mp-pages/pages/qorder-view/qorder-view.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_16_1()
var e2H=_n('view')
_rz(z,e2H,'class',0,e,s,gg)
_(r,e2H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/qorder-view/qorder-view.wxml'] = [$gwx97_XC_16, './train/mp-pages/pages/qorder-view/qorder-view.wxml'];else __wxAppCode__['train/mp-pages/pages/qorder-view/qorder-view.wxml'] = $gwx97_XC_16( './train/mp-pages/pages/qorder-view/qorder-view.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/mp-pages/pages/qorder-view/qorder-view.wxss'] = setCssToHead([".",[1],"empty-page{background-color:#fff;height:100vh;width:100vw}\n",],undefined,{path:"./train/mp-pages/pages/qorder-view/qorder-view.wxss"});
}$gwx97_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_17 || [];
function gz$gwx97_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-page'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_17=true;
var x=['./train/mp-pages/pages/submit/submit.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_17_1()
var o4H=_n('view')
_rz(z,o4H,'class',0,e,s,gg)
_(r,o4H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/submit/submit.wxml'] = [$gwx97_XC_17, './train/mp-pages/pages/submit/submit.wxml'];else __wxAppCode__['train/mp-pages/pages/submit/submit.wxml'] = $gwx97_XC_17( './train/mp-pages/pages/submit/submit.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/mp-pages/pages/submit/submit.wxss'] = setCssToHead([".",[1],"empty-page{background-color:#fff;height:100vh;width:100vw}\n",],undefined,{path:"./train/mp-pages/pages/submit/submit.wxss"});
}$gwx97_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_18 || [];
function gz$gwx97_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-page'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_18=true;
var x=['./train/mp-pages/pages/train-list/train-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_18_1()
var o6H=_n('view')
_rz(z,o6H,'class',0,e,s,gg)
_(r,o6H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/train-list/train-list.wxml'] = [$gwx97_XC_18, './train/mp-pages/pages/train-list/train-list.wxml'];else __wxAppCode__['train/mp-pages/pages/train-list/train-list.wxml'] = $gwx97_XC_18( './train/mp-pages/pages/train-list/train-list.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/mp-pages/pages/train-list/train-list.wxss'] = setCssToHead([".",[1],"empty-page{background-color:#fff;height:100vh;width:100vw}\n",],undefined,{path:"./train/mp-pages/pages/train-list/train-list.wxss"});
}$gwx97_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_19 || [];
function gz$gwx97_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-page'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_19=true;
var x=['./train/mp-pages/pages/train-seat/train-seat.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_19_1()
var c8H=_n('view')
_rz(z,c8H,'class',0,e,s,gg)
_(r,c8H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/train-seat/train-seat.wxml'] = [$gwx97_XC_19, './train/mp-pages/pages/train-seat/train-seat.wxml'];else __wxAppCode__['train/mp-pages/pages/train-seat/train-seat.wxml'] = $gwx97_XC_19( './train/mp-pages/pages/train-seat/train-seat.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/mp-pages/pages/train-seat/train-seat.wxss'] = setCssToHead([".",[1],"empty-page{background-color:#fff;height:100vh;width:100vw}\n",],undefined,{path:"./train/mp-pages/pages/train-seat/train-seat.wxss"});
}$gwx97_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_20 || [];
function gz$gwx97_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-page'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_20=true;
var x=['./train/mp-pages/pages/voucher-info/voucher-info.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_20_1()
var o0H=_n('view')
_rz(z,o0H,'class',0,e,s,gg)
_(r,o0H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/voucher-info/voucher-info.wxml'] = [$gwx97_XC_20, './train/mp-pages/pages/voucher-info/voucher-info.wxml'];else __wxAppCode__['train/mp-pages/pages/voucher-info/voucher-info.wxml'] = $gwx97_XC_20( './train/mp-pages/pages/voucher-info/voucher-info.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/mp-pages/pages/voucher-info/voucher-info.wxss'] = setCssToHead([".",[1],"empty-page{background-color:#fff;height:100vh;width:100vw}\n",],undefined,{path:"./train/mp-pages/pages/voucher-info/voucher-info.wxss"});
}$gwx97_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_21 || [];
function gz$gwx97_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-page'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_21=true;
var x=['./train/mp-pages/pages/voucher/voucher.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_21_1()
var oBI=_n('view')
_rz(z,oBI,'class',0,e,s,gg)
_(r,oBI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/voucher/voucher.wxml'] = [$gwx97_XC_21, './train/mp-pages/pages/voucher/voucher.wxml'];else __wxAppCode__['train/mp-pages/pages/voucher/voucher.wxml'] = $gwx97_XC_21( './train/mp-pages/pages/voucher/voucher.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/mp-pages/pages/voucher/voucher.wxss'] = setCssToHead([".",[1],"empty-page{background-color:#fff;height:100vh;width:100vw}\n",],undefined,{path:"./train/mp-pages/pages/voucher/voucher.wxss"});
}$gwx97_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_22 || [];
function gz$gwx97_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-page'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_22=true;
var x=['./train/mp-pages/pages/wechat-withhold/wechat-withhold.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_22_1()
var aDI=_n('view')
_rz(z,aDI,'class',0,e,s,gg)
_(r,aDI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/wechat-withhold/wechat-withhold.wxml'] = [$gwx97_XC_22, './train/mp-pages/pages/wechat-withhold/wechat-withhold.wxml'];else __wxAppCode__['train/mp-pages/pages/wechat-withhold/wechat-withhold.wxml'] = $gwx97_XC_22( './train/mp-pages/pages/wechat-withhold/wechat-withhold.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/mp-pages/pages/wechat-withhold/wechat-withhold.wxss'] = setCssToHead([".",[1],"empty-page{background-color:#fff;height:100vh;width:100vw}\n",],undefined,{path:"./train/mp-pages/pages/wechat-withhold/wechat-withhold.wxss"});
}$gwx97_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_23 || [];
function gz$gwx97_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-page'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_23=true;
var x=['./train/mp-pages/pages/withhold-agreement/withhold-agreement.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_23_1()
var eFI=_n('view')
_rz(z,eFI,'class',0,e,s,gg)
_(r,eFI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/withhold-agreement/withhold-agreement.wxml'] = [$gwx97_XC_23, './train/mp-pages/pages/withhold-agreement/withhold-agreement.wxml'];else __wxAppCode__['train/mp-pages/pages/withhold-agreement/withhold-agreement.wxml'] = $gwx97_XC_23( './train/mp-pages/pages/withhold-agreement/withhold-agreement.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/mp-pages/pages/withhold-agreement/withhold-agreement.wxss'] = setCssToHead([".",[1],"empty-page{background-color:#fff;height:100vh;width:100vw}\n",],undefined,{path:"./train/mp-pages/pages/withhold-agreement/withhold-agreement.wxss"});
}$gwx97_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_24 || [];
function gz$gwx97_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'buy-terms'])
Z([[7],[3,'scrollTop']])
Z([3,'tip-title'])
Z([3,'身份核验'])
Z([3,'tip-des'])
Z([3,'互联网购票实行实名验证，订单中首次乘坐火车的乘客，请先凭有效证件到车站窗口办理核验。否则可能出票失败，敬请谅解！'])
Z(z[3])
Z([3,'购票说明'])
Z([3,'view'])
Z([3,'暂不支持站台票/军人票的预订，如需购买请携有效证件到火车站或代售点进行购买'])
Z([3,'因受全国各铁路局的不同规定与要求，无法承诺百分百出票成功，我们预先收取您的票款，如果出票失败，会在3~10个工作日原路返回您的支付账户'])
Z([3,'网络订票无法保证车票连座，无法指定卧铺铺位，如您需要连座票，下铺票，请选择前往车站、线下售票点购票'])
Z([3,'用户通过美团网委托购买火车票及其他产品的相关服务，均由第三方提供，本平台仅为技术服务提供方，不介入用户与服务方之间的购票纠纷，但本平台将提供一切协助，保护用户的合法权益'])
Z([3,'terms-support-child'])
Z(z[3])
Z([3,'儿童购票说明'])
Z(z[9])
Z([3,'儿童不能单独乘车，为确保儿童出行安全，儿童需有成人同行'])
Z([3,'身高在1.2米～1.5米的儿童需购买儿童票，每位成年旅客可以免费携带一名身高1.2米以下的儿童。超过一名时，超过的人数应买儿童票'])
Z([3,'由于儿童票价格不定，先按照成人票价收取费用，之后会根据实际出票价格退换差价'])
Z([3,'卧铺儿童票与同行成人各有床位，需要与儿童共用床位的，请至车站买票。儿童使用同行成人的证件取票，取票时请用成人证件在自助取票机或取票窗口取票'])
Z([3,'请根据儿童实际身高来购票，如在进站时由于儿童身高超过标准无法进站，美团不承担任何责任'])
Z(z[3])
Z([3,'取票说明'])
Z(z[9])
Z([3,'车票预订成功后，凭乘车人购票时使用的有效证件原件到车站售票窗口、铁路客票代售点或火车站网络取票机上办理取票，非二代身份证购票的用户只能在火车站窗口办理取票'])
Z(z[14])
Z([3,'儿童使用同行成人的证件取票，取票时请用成人证件在自助取票机或取票窗口取票'])
Z([3,'有效身份证件信息、订单号码等不一致的，不能换票。'])
Z(z[3])
Z([3,'退票说明'])
Z(z[9])
Z([3,'美团支持全天候24小时退票'])
Z([3,'如您已在火车站办理退票，退款会在3~15个工作日内原路退回您的支付账户，请您妥善保管退票存根，耐心等待'])
Z([3,'refund-terms'])
Z([3,'退票时每张火车票按照如下梯次收取退票手续费： '])
Z([3,'view refund-terms-price'])
Z([3,'开车前8天及以上以上，不收取退票费'])
Z([3,'开车前48小时以上，按票价5%计'])
Z([3,'开车前24~48小时，按票价10%计'])
Z([3,'开车前24小时以内，按票价20%计'])
Z([3,'计算的手续费尾数小于0.25元的舍去，0.25元以上且小于0.75元的计为0.5元，0.75元以上进为1元。手续费最低按2元收取'])
Z([3,'最终退款以铁路局实退为准'])
Z(z[3])
Z([3,'退款周期'])
Z(z[9])
Z([3,'美团订单退款周期为3~10个工作日，原路返还到支付账户'])
Z(z[3])
Z([3,'报销凭证'])
Z(z[9])
Z([3,'铁路部门出具的车票、区段票、代用票、客运运价杂费收据、退票费报销凭证、退票报销凭证、定额票、手续费等运输票据，具有发票属性，可用于报销'])
Z([3,'退票/改签后10个工作日内，乘车人本人凭有效证件及12306取票号，在车站窗口索取发票；非乘车人本人索要发票，须持取票人身份证和乘车人有效证件以及12306取票号，在车站窗口索取发票'])
Z(z[3])
Z([3,'其他'])
Z(z[9])
Z([3,'其他未尽事项的说明以铁路局12306网站购票规定(https://kyfw.12306.cn/otn/gonggao/help.html)为准'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_24=true;
var x=['./train/pages/buy-terms/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_24_1()
var oHI=_n('view')
_rz(z,oHI,'class',0,e,s,gg)
var xII=_mz(z,'scroll-view',['scrollWithAnimation',-1,'scrollY',-1,'class',1,'scrollIntoView',1],[],e,s,gg)
var oJI=_n('view')
var fKI=_n('view')
_rz(z,fKI,'class',3,e,s,gg)
var cLI=_oz(z,4,e,s,gg)
_(fKI,cLI)
_(oJI,fKI)
var hMI=_n('view')
_rz(z,hMI,'class',5,e,s,gg)
var oNI=_oz(z,6,e,s,gg)
_(hMI,oNI)
_(oJI,hMI)
_(xII,oJI)
var cOI=_n('view')
var oPI=_n('view')
_rz(z,oPI,'class',7,e,s,gg)
var lQI=_oz(z,8,e,s,gg)
_(oPI,lQI)
_(cOI,oPI)
var aRI=_n('view')
_rz(z,aRI,'class',9,e,s,gg)
var tSI=_n('view')
var eTI=_oz(z,10,e,s,gg)
_(tSI,eTI)
_(aRI,tSI)
var bUI=_n('view')
var oVI=_oz(z,11,e,s,gg)
_(bUI,oVI)
_(aRI,bUI)
var xWI=_n('view')
var oXI=_oz(z,12,e,s,gg)
_(xWI,oXI)
_(aRI,xWI)
var fYI=_n('view')
var cZI=_oz(z,13,e,s,gg)
_(fYI,cZI)
_(aRI,fYI)
_(cOI,aRI)
_(xII,cOI)
var h1I=_n('view')
_rz(z,h1I,'class',14,e,s,gg)
var o2I=_n('view')
_rz(z,o2I,'class',15,e,s,gg)
var c3I=_oz(z,16,e,s,gg)
_(o2I,c3I)
_(h1I,o2I)
var o4I=_n('view')
_rz(z,o4I,'class',17,e,s,gg)
var l5I=_n('view')
var a6I=_oz(z,18,e,s,gg)
_(l5I,a6I)
_(o4I,l5I)
var t7I=_n('view')
var e8I=_oz(z,19,e,s,gg)
_(t7I,e8I)
_(o4I,t7I)
var b9I=_n('view')
var o0I=_oz(z,20,e,s,gg)
_(b9I,o0I)
_(o4I,b9I)
var xAJ=_n('view')
var oBJ=_oz(z,21,e,s,gg)
_(xAJ,oBJ)
_(o4I,xAJ)
var fCJ=_n('view')
var cDJ=_oz(z,22,e,s,gg)
_(fCJ,cDJ)
_(o4I,fCJ)
_(h1I,o4I)
_(xII,h1I)
var hEJ=_n('view')
var oFJ=_n('view')
_rz(z,oFJ,'class',23,e,s,gg)
var cGJ=_oz(z,24,e,s,gg)
_(oFJ,cGJ)
_(hEJ,oFJ)
var oHJ=_n('view')
_rz(z,oHJ,'class',25,e,s,gg)
var lIJ=_n('view')
var aJJ=_oz(z,26,e,s,gg)
_(lIJ,aJJ)
_(oHJ,lIJ)
var tKJ=_n('view')
_rz(z,tKJ,'class',27,e,s,gg)
var eLJ=_oz(z,28,e,s,gg)
_(tKJ,eLJ)
_(oHJ,tKJ)
var bMJ=_n('view')
var oNJ=_oz(z,29,e,s,gg)
_(bMJ,oNJ)
_(oHJ,bMJ)
_(hEJ,oHJ)
_(xII,hEJ)
var xOJ=_n('view')
var oPJ=_n('view')
_rz(z,oPJ,'class',30,e,s,gg)
var fQJ=_oz(z,31,e,s,gg)
_(oPJ,fQJ)
_(xOJ,oPJ)
var cRJ=_n('view')
_rz(z,cRJ,'class',32,e,s,gg)
var hSJ=_n('view')
var oTJ=_oz(z,33,e,s,gg)
_(hSJ,oTJ)
_(cRJ,hSJ)
var cUJ=_n('view')
var oVJ=_oz(z,34,e,s,gg)
_(cUJ,oVJ)
_(cRJ,cUJ)
var lWJ=_n('view')
_rz(z,lWJ,'class',35,e,s,gg)
var aXJ=_oz(z,36,e,s,gg)
_(lWJ,aXJ)
var tYJ=_n('view')
_rz(z,tYJ,'class',37,e,s,gg)
var eZJ=_n('view')
var b1J=_oz(z,38,e,s,gg)
_(eZJ,b1J)
_(tYJ,eZJ)
var o2J=_n('view')
var x3J=_oz(z,39,e,s,gg)
_(o2J,x3J)
_(tYJ,o2J)
var o4J=_n('view')
var f5J=_oz(z,40,e,s,gg)
_(o4J,f5J)
_(tYJ,o4J)
var c6J=_n('view')
var h7J=_oz(z,41,e,s,gg)
_(c6J,h7J)
_(tYJ,c6J)
var o8J=_n('view')
var c9J=_oz(z,42,e,s,gg)
_(o8J,c9J)
_(tYJ,o8J)
var o0J=_n('view')
var lAK=_oz(z,43,e,s,gg)
_(o0J,lAK)
_(tYJ,o0J)
_(lWJ,tYJ)
_(cRJ,lWJ)
_(xOJ,cRJ)
_(xII,xOJ)
var aBK=_n('view')
var tCK=_n('view')
_rz(z,tCK,'class',44,e,s,gg)
var eDK=_oz(z,45,e,s,gg)
_(tCK,eDK)
_(aBK,tCK)
var bEK=_n('view')
_rz(z,bEK,'class',46,e,s,gg)
var oFK=_n('view')
var xGK=_oz(z,47,e,s,gg)
_(oFK,xGK)
_(bEK,oFK)
_(aBK,bEK)
_(xII,aBK)
var oHK=_n('view')
var fIK=_n('view')
_rz(z,fIK,'class',48,e,s,gg)
var cJK=_oz(z,49,e,s,gg)
_(fIK,cJK)
_(oHK,fIK)
var hKK=_n('view')
_rz(z,hKK,'class',50,e,s,gg)
var oLK=_n('view')
var cMK=_oz(z,51,e,s,gg)
_(oLK,cMK)
_(hKK,oLK)
var oNK=_n('view')
var lOK=_oz(z,52,e,s,gg)
_(oNK,lOK)
_(hKK,oNK)
_(oHK,hKK)
_(xII,oHK)
var aPK=_n('view')
var tQK=_n('view')
_rz(z,tQK,'class',53,e,s,gg)
var eRK=_oz(z,54,e,s,gg)
_(tQK,eRK)
_(aPK,tQK)
var bSK=_n('view')
_rz(z,bSK,'class',55,e,s,gg)
var oTK=_n('view')
var xUK=_oz(z,56,e,s,gg)
_(oTK,xUK)
_(bSK,oTK)
_(aPK,bSK)
_(xII,aPK)
_(oHI,xII)
_(r,oHI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy-terms/index.wxml'] = [$gwx97_XC_24, './train/pages/buy-terms/index.wxml'];else __wxAppCode__['train/pages/buy-terms/index.wxml'] = $gwx97_XC_24( './train/pages/buy-terms/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/buy-terms/index.wxss'] = setCssToHead([".",[1],"page,body{background-color:#fff;height:100%;margin:0;padding:0}\n.",[1],"buy-terms .",[1],"tip-title{color:#333;font-size:",[0,28],";padding:",[0,30],"}\n.",[1],"buy-terms .",[1],"tip-des{padding:0 ",[0,30]," ",[0,30],"}\n.",[1],"buy-terms .",[1],"tip-des,.",[1],"buy-terms .",[1],"view{color:#666;font-size:",[0,24],";line-height:",[0,38],"}\n.",[1],"buy-terms .",[1],"view{padding:0 ",[0,30],"}\n.",[1],"buy-terms .",[1],"view wx-view{padding:0 0 ",[0,30]," ",[0,20],";position:relative}\n.",[1],"buy-terms .",[1],"view wx-view:before{background:#c8c8c8;border-radius:",[0,2],";content:\x22\x22;display:inline-block;height:",[0,8],";left:0;position:absolute;top:",[0,10],";width:",[0,8],"}\n.",[1],"buy-terms .",[1],"view .",[1],"refund-terms-price{padding-bottom:0}\n.",[1],"buy-terms .",[1],"view .",[1],"refund-terms-price:before{width:0}\n.",[1],"buy-terms .",[1],"view .",[1],"refund-terms{padding-bottom:0}\n.",[1],"buy-terms .",[1],"tip-title-student{margin-top:",[0,30],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/buy-terms/index.wxss:1:366)",{path:"./train/pages/buy-terms/index.wxss"});
}$gwx97_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_25 || [];
function gz$gwx97_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'passenger-selected'])
Z([3,'selected-list'])
Z([3,'passengerItem'])
Z([[6],[[7],[3,'passenger']],[3,'selectedPassengers']])
Z([3,'unique'])
Z([3,'passenger-item'])
Z([3,'delPassengerHandler'])
Z([3,'icon-delete'])
Z([[7],[3,'index']])
Z([3,'icon-delete-image'])
Z([3,'https://p0.meituan.net/travelcube/3589aaeec83dbdc975a6fa3c763dbb15405.png@36w_36h_80q'])
Z([3,'person'])
Z([3,'person-name-type'])
Z([3,'name'])
Z([a,[[6],[[7],[3,'passengerItem']],[3,'passenger_name']]])
Z([[6],[[7],[3,'passengerItem']],[3,'isStudentToAdult']])
Z([3,'type'])
Z([3,' 本次以成人票购买 '])
Z(z[16])
Z([a,[[6],[[7],[3,'passengerItem']],[3,'passenger_type_name']],[3,'票']])
Z([3,'person-no'])
Z([a,[[6],[[7],[3,'passengerItem']],[3,'passenger_id_type_name']]])
Z([3,'person-num'])
Z([a,[[6],[[7],[3,'passengerItem']],[3,'passenger_id_no_decode']]])
Z([[6],[[7],[3,'passengerItem']],[3,'isShowStudentExplain']])
Z([3,'clickStudentExplain'])
Z([3,'student-explain'])
Z([3,'学生票说明'])
Z([3,'selected-btn'])
Z([3,'addAdultHandler'])
Z([3,'passenger-add'])
Z([3,'icon-add'])
Z([3,'https://p1.meituan.net/travelcube/de3a44fe3f75eafddd341af4d4903157598.png@36w_36h_80q'])
Z([3,'selected-btn-dec'])
Z([3,'添加乘客'])
Z([3,'vertical-line'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_25=true;
var x=['./train/pages/buy/components/passenger-selected/passenger-selected.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_25_1()
var fWK=_n('view')
var cXK=_n('view')
_rz(z,cXK,'class',0,e,s,gg)
var hYK=_n('view')
_rz(z,hYK,'class',1,e,s,gg)
var oZK=_v()
_(hYK,oZK)
var c1K=function(l3K,o2K,a4K,gg){
var e6K=_n('view')
_rz(z,e6K,'class',5,l3K,o2K,gg)
var b7K=_mz(z,'view',['bindtap',6,'class',1,'data-index',2],[],l3K,o2K,gg)
var o8K=_mz(z,'image',['class',9,'src',1],[],l3K,o2K,gg)
_(b7K,o8K)
_(e6K,b7K)
var x9K=_n('view')
_rz(z,x9K,'class',11,l3K,o2K,gg)
var fAL=_n('view')
_rz(z,fAL,'class',12,l3K,o2K,gg)
var hCL=_n('text')
_rz(z,hCL,'class',13,l3K,o2K,gg)
var oDL=_oz(z,14,l3K,o2K,gg)
_(hCL,oDL)
_(fAL,hCL)
var cBL=_v()
_(fAL,cBL)
if(_oz(z,15,l3K,o2K,gg)){cBL.wxVkey=1
var cEL=_n('text')
_rz(z,cEL,'class',16,l3K,o2K,gg)
var oFL=_oz(z,17,l3K,o2K,gg)
_(cEL,oFL)
_(cBL,cEL)
}
else{cBL.wxVkey=2
var lGL=_n('text')
_rz(z,lGL,'class',18,l3K,o2K,gg)
var aHL=_oz(z,19,l3K,o2K,gg)
_(lGL,aHL)
_(cBL,lGL)
}
cBL.wxXCkey=1
_(x9K,fAL)
var tIL=_n('view')
_rz(z,tIL,'class',20,l3K,o2K,gg)
var eJL=_n('text')
var bKL=_oz(z,21,l3K,o2K,gg)
_(eJL,bKL)
_(tIL,eJL)
var oLL=_n('text')
_rz(z,oLL,'class',22,l3K,o2K,gg)
var xML=_oz(z,23,l3K,o2K,gg)
_(oLL,xML)
_(tIL,oLL)
_(x9K,tIL)
var o0K=_v()
_(x9K,o0K)
if(_oz(z,24,l3K,o2K,gg)){o0K.wxVkey=1
var oNL=_mz(z,'text',['bindtap',25,'class',1],[],l3K,o2K,gg)
var fOL=_oz(z,27,l3K,o2K,gg)
_(oNL,fOL)
_(o0K,oNL)
}
o0K.wxXCkey=1
_(e6K,x9K)
_(a4K,e6K)
return a4K
}
oZK.wxXCkey=4
_2z(z,3,c1K,e,s,gg,oZK,'passengerItem','index','unique')
_(cXK,hYK)
var cPL=_n('view')
_rz(z,cPL,'class',28,e,s,gg)
var hQL=_mz(z,'view',['catchtap',29,'class',1],[],e,s,gg)
var oRL=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(hQL,oRL)
var cSL=_n('text')
_rz(z,cSL,'class',33,e,s,gg)
var oTL=_oz(z,34,e,s,gg)
_(cSL,oTL)
_(hQL,cSL)
_(cPL,hQL)
var lUL=_n('view')
_rz(z,lUL,'class',35,e,s,gg)
_(cPL,lUL)
_(cXK,cPL)
_(fWK,cXK)
_(r,fWK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/passenger-selected/passenger-selected.wxml'] = [$gwx97_XC_25, './train/pages/buy/components/passenger-selected/passenger-selected.wxml'];else __wxAppCode__['train/pages/buy/components/passenger-selected/passenger-selected.wxml'] = $gwx97_XC_25( './train/pages/buy/components/passenger-selected/passenger-selected.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/buy/components/passenger-selected/passenger-selected.wxss'] = setCssToHead([".",[1],"passenger-selected{margin-top:",[0,20],"}\n.",[1],"passenger-selected .",[1],"selected-list{border-bottom:1px solid #eee}\n.",[1],"passenger-selected .",[1],"selected-list .",[1],"passenger-item{background:#fff;display:flex;height:",[0,132],";line-height:1}\n.",[1],"passenger-selected .",[1],"selected-list .",[1],"passenger-item .",[1],"icon-delete{box-sizing:border-box;padding:",[0,46]," ",[0,32],";width:",[0,100],"}\n.",[1],"passenger-selected .",[1],"selected-list .",[1],"passenger-item .",[1],"icon-delete .",[1],"icon-delete-image{height:",[0,36],";width:",[0,36],"}\n.",[1],"passenger-selected .",[1],"selected-list .",[1],"passenger-item:not(:last-child) .",[1],"person{border-bottom:1px solid #eee}\n.",[1],"passenger-selected .",[1],"selected-list .",[1],"passenger-item .",[1],"student-explain{color:#0777ee;font-size:",[0,22],";position:absolute;right:",[0,24],";top:",[0,32],"}\n.",[1],"passenger-selected .",[1],"selected-list .",[1],"passenger-item .",[1],"person{color:#888;flex:1;font-size:",[0,26],";position:relative}\n.",[1],"passenger-selected .",[1],"selected-list .",[1],"passenger-item .",[1],"person .",[1],"person-name-type{align-items:center;display:flex;flex-direction:row;padding:",[0,32]," 0 ",[0,12],"}\n.",[1],"passenger-selected .",[1],"selected-list .",[1],"passenger-item .",[1],"person .",[1],"person-name-type .",[1],"name{color:#000;font-size:",[0,30],"}\n.",[1],"passenger-selected .",[1],"selected-list .",[1],"passenger-item .",[1],"person .",[1],"person-name-type .",[1],"type{border:",[0,1]," solid #999;border-radius:",[0,6],";color:#999;font-size:",[0,20],";font-weight:500;line-height:",[0,28],";margin-left:",[0,6],";padding:",[0,2]," ",[0,6],"}\n.",[1],"passenger-selected .",[1],"selected-list .",[1],"passenger-item .",[1],"person .",[1],"person-no .",[1],"person-num{margin-left:",[0,12],"}\n.",[1],"passenger-selected .",[1],"selected-btn{background:#fff;color:#f24e4c;display:flex;font-size:",[0,30],";height:",[0,88],";line-height:",[0,88],";text-align:center}\n.",[1],"passenger-selected .",[1],"selected-btn .",[1],"passenger-add{flex:1}\n.",[1],"passenger-selected .",[1],"selected-btn .",[1],"passenger-add .",[1],"icon-add{display:inline-block;height:",[0,36],";vertical-align:sub;width:",[0,36],"}\n.",[1],"passenger-selected .",[1],"selected-btn .",[1],"child-add{flex:1}\n.",[1],"passenger-selected .",[1],"selected-btn .",[1],"child-add .",[1],"icon-child{display:inline-block;height:",[0,36],";vertical-align:sub;width:",[0,36],"}\n.",[1],"passenger-selected .",[1],"selected-btn .",[1],"selected-btn-dec{margin-left:",[0,12],"}\n.",[1],"passenger-selected .",[1],"vertical-line{border-left:1px solid #eee;content:\x22\x22;height:",[0,36],";position:relative;top:",[0,26],"}\n",],undefined,{path:"./train/pages/buy/components/passenger-selected/passenger-selected.wxss"});
}$gwx97_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_26 || [];
function gz$gwx97_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'seat-opt-normal'])
Z([3,'seat-opt-normal-container'])
Z([3,'seat-opt-background'])
Z([3,'https://p1.meituan.net/travelcube/1c414c55580574a956eefa059f17a66f12540.png@750w_80q'])
Z([3,'seat-opt-container'])
Z([3,'seat-opt-title'])
Z([a,[[6],[[7],[3,'normalSeatInfo']],[3,'serviceModuleTitle']]])
Z([3,'seat-opt-card'])
Z([3,'seat-opt-card-icon'])
Z([[6],[[7],[3,'normalSeatInfo']],[3,'selectSeatIcon']])
Z([3,'seat-opt-card-info'])
Z([3,'seat-opt-card-info-title'])
Z([a,[[6],[[7],[3,'normalSeatInfo']],[3,'selectSeatTitle']]])
Z([3,'gotoExplain'])
Z([3,'https://p0.meituan.net/travelcube/d8851820544e675780723dd1484e1c26599.png'])
Z([3,'seat-opt-card-info-desc'])
Z([a,[[6],[[7],[3,'normalSeatInfo']],[3,'selectSeatDesc']]])
Z([3,'select-seats-container flex-center'])
Z([3,'index'])
Z([3,'seat'])
Z([[7],[3,'customeSeatList']])
Z(z[18])
Z([3,'select-seats-item'])
Z([[7],[3,'index']])
Z([[7],[3,'seat']])
Z([a,[3,'margin-right: '],[[2,'?:'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'customeSeatList']],[3,'length']],[1,0]],[[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'customeSeatList']],[3,'length']],[1,1]]]],[1,'12rpx'],[1,'0']]])
Z([3,'select-seats-item-title-container'])
Z([3,'select-seats-item-title'])
Z([a,[[6],[[7],[3,'seat']],[3,'name']]])
Z([3,'select-seats-item-tag'])
Z([a,[[6],[[7],[3,'seat']],[3,'tag']]])
Z([3,'select-seats-item-content flex-center'])
Z([3,'select-seats-item-price'])
Z([3,'¥'])
Z([a,[[6],[[7],[3,'seat']],[3,'price']]])
Z([3,'/人'])
Z([3,'select-seats-item-count'])
Z([3,'minusSelectSeatHandler'])
Z([3,'select-seats-item-icon'])
Z(z[24])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'seat']],[3,'count']],[1,0]],[1,'https://p0.meituan.net/travelcube/9fd5cf1ce0083d1fa3c246dfaa8a175e165.png'],[1,'https://p0.meituan.net/travelcube/5ecd5d70ee9b2a0ac2501f3f9a2315af165.png']])
Z([a,[[6],[[7],[3,'seat']],[3,'count']]])
Z([3,'addSelectSeatHandler'])
Z(z[38])
Z(z[24])
Z([[6],[[7],[3,'normalSeatInfo']],[3,'plusIcon']])
Z([[2,'>'],[[7],[3,'selectNormalSeatCount']],[1,0]])
Z([3,'select-seats-agreement flex-center'])
Z([a,[[6],[[7],[3,'normalSeatInfo']],[3,'acceptOtherTip']]])
Z([3,'changeAgreementStatus'])
Z([3,'switch'])
Z([3,'#FFD100'])
Z(z[50])
Z(z[46])
Z([3,'seat-opt-normal-explain'])
Z([a,[[6],[[7],[3,'normalSeatInfo']],[3,'selectServiceBottomExplainTitle']]])
Z([3,'gotoRefundExplain'])
Z([3,'https://p0.meituan.net/travelcube/7b0806f8b7bea32c616124d8b4da38d0695.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_26=true;
var x=['./train/pages/buy/components/seat-opt-normal/seat-opt-normal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_26_1()
var tWL=_n('view')
_rz(z,tWL,'class',0,e,s,gg)
var bYL=_n('view')
_rz(z,bYL,'class',1,e,s,gg)
var oZL=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(bYL,oZL)
var x1L=_n('view')
_rz(z,x1L,'class',4,e,s,gg)
var f3L=_n('text')
_rz(z,f3L,'class',5,e,s,gg)
var c4L=_oz(z,6,e,s,gg)
_(f3L,c4L)
_(x1L,f3L)
var h5L=_n('view')
_rz(z,h5L,'class',7,e,s,gg)
var o6L=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
_(h5L,o6L)
var c7L=_n('view')
_rz(z,c7L,'class',10,e,s,gg)
var o8L=_n('view')
_rz(z,o8L,'class',11,e,s,gg)
var l9L=_n('text')
var a0L=_oz(z,12,e,s,gg)
_(l9L,a0L)
_(o8L,l9L)
var tAM=_mz(z,'image',['bindtap',13,'src',1],[],e,s,gg)
_(o8L,tAM)
_(c7L,o8L)
var eBM=_n('text')
_rz(z,eBM,'class',15,e,s,gg)
var bCM=_oz(z,16,e,s,gg)
_(eBM,bCM)
_(c7L,eBM)
_(h5L,c7L)
_(x1L,h5L)
var oDM=_n('view')
_rz(z,oDM,'class',17,e,s,gg)
var xEM=_v()
_(oDM,xEM)
var oFM=function(cHM,fGM,hIM,gg){
var cKM=_mz(z,'view',['class',22,'data-index',1,'data-seat',2,'style',3],[],cHM,fGM,gg)
var oLM=_n('view')
_rz(z,oLM,'class',26,cHM,fGM,gg)
var lMM=_n('text')
_rz(z,lMM,'class',27,cHM,fGM,gg)
var aNM=_oz(z,28,cHM,fGM,gg)
_(lMM,aNM)
_(oLM,lMM)
var tOM=_n('text')
_rz(z,tOM,'class',29,cHM,fGM,gg)
var ePM=_oz(z,30,cHM,fGM,gg)
_(tOM,ePM)
_(oLM,tOM)
_(cKM,oLM)
var bQM=_n('view')
_rz(z,bQM,'class',31,cHM,fGM,gg)
var oRM=_n('text')
_rz(z,oRM,'class',32,cHM,fGM,gg)
var xSM=_oz(z,33,cHM,fGM,gg)
_(oRM,xSM)
var oTM=_n('text')
var fUM=_oz(z,34,cHM,fGM,gg)
_(oTM,fUM)
_(oRM,oTM)
var cVM=_oz(z,35,cHM,fGM,gg)
_(oRM,cVM)
_(bQM,oRM)
var hWM=_n('view')
_rz(z,hWM,'class',36,cHM,fGM,gg)
var oXM=_mz(z,'image',['catchtap',37,'class',1,'data-seat',2,'src',3],[],cHM,fGM,gg)
_(hWM,oXM)
var cYM=_n('text')
var oZM=_oz(z,41,cHM,fGM,gg)
_(cYM,oZM)
_(hWM,cYM)
var l1M=_mz(z,'image',['catchtap',42,'class',1,'data-seat',2,'src',3],[],cHM,fGM,gg)
_(hWM,l1M)
_(bQM,hWM)
_(cKM,bQM)
_(hIM,cKM)
return hIM
}
xEM.wxXCkey=4
_2z(z,20,oFM,e,s,gg,xEM,'seat','index','index')
_(x1L,oDM)
var o2L=_v()
_(x1L,o2L)
if(_oz(z,46,e,s,gg)){o2L.wxVkey=1
var a2M=_n('view')
_rz(z,a2M,'class',47,e,s,gg)
var t3M=_n('text')
var e4M=_oz(z,48,e,s,gg)
_(t3M,e4M)
_(a2M,t3M)
var b5M=_mz(z,'switch',['bindchange',49,'class',1,'color',2,'type',3],[],e,s,gg)
_(a2M,b5M)
_(o2L,a2M)
}
o2L.wxXCkey=1
_(bYL,x1L)
_(tWL,bYL)
var eXL=_v()
_(tWL,eXL)
if(_oz(z,53,e,s,gg)){eXL.wxVkey=1
var o6M=_n('view')
_rz(z,o6M,'class',54,e,s,gg)
var x7M=_n('text')
var o8M=_oz(z,55,e,s,gg)
_(x7M,o8M)
_(o6M,x7M)
var f9M=_mz(z,'image',['bindtap',56,'src',1],[],e,s,gg)
_(o6M,f9M)
_(eXL,o6M)
}
eXL.wxXCkey=1
eXL.wxXCkey=3
_(r,tWL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/seat-opt-normal/seat-opt-normal.wxml'] = [$gwx97_XC_26, './train/pages/buy/components/seat-opt-normal/seat-opt-normal.wxml'];else __wxAppCode__['train/pages/buy/components/seat-opt-normal/seat-opt-normal.wxml'] = $gwx97_XC_26( './train/pages/buy/components/seat-opt-normal/seat-opt-normal.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/buy/components/seat-opt-normal/seat-opt-normal.wxss'] = setCssToHead([".",[1],"seat-opt-normal{background-color:#f0f7ff;border-radius:",[0,24],";margin:",[0,18]," ",[0,24],"}\n.",[1],"seat-opt-normal .",[1],"seat-opt-normal-container{background:#fff;border-radius:",[0,24],";padding:",[0,35]," ",[0,24]," ",[0,30],";position:relative}\n.",[1],"seat-opt-normal .",[1],"seat-opt-background{height:",[0,102],";left:0;position:absolute;top:0;width:100%}\n.",[1],"seat-opt-normal .",[1],"flex-center{align-items:center;display:flex;flex-direction:row;justify-content:space-between}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container{position:relative;z-index:10}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container .",[1],"seat-opt-title{color:#0777ee;font-family:PingFangSC-Semibold;font-size:",[0,32],";font-weight:600}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container .",[1],"seat-opt-card{align-items:center;display:flex;flex-direction:row;padding:",[0,30]," 0}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container .",[1],"seat-opt-card .",[1],"seat-opt-card-icon{height:",[0,48],";margin-right:",[0,12],";width:",[0,48],"}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container .",[1],"seat-opt-card .",[1],"seat-opt-card-info-title{align-items:center;display:flex;flex-direction:row}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container .",[1],"seat-opt-card .",[1],"seat-opt-card-info-title wx-text{color:#222;font-size:",[0,32],";font-weight:500;line-height:",[0,44],"}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container .",[1],"seat-opt-card .",[1],"seat-opt-card-info-title wx-image{height:",[0,28],";margin-left:",[0,6],";width:",[0,28],"}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container .",[1],"seat-opt-card .",[1],"seat-opt-card-info-desc{color:#666;font-size:",[0,24],";line-height:",[0,32],";margin-top:",[0,6],"}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container .",[1],"select-seats-container .",[1],"select-seats-item{background-color:hsla(0,0%,96%,.6);border-radius:",[0,18],";flex:1;padding:",[0,24],"}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container .",[1],"select-seats-container .",[1],"select-seats-item .",[1],"select-seats-item-title-container{align-items:flex-end;display:flex;flex-direction:row;margin-bottom:",[0,8],"}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container .",[1],"select-seats-container .",[1],"select-seats-item .",[1],"select-seats-item-title{color:rgba(0,0,0,.84);font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;line-height:",[0,40],"}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container .",[1],"select-seats-container .",[1],"select-seats-item .",[1],"select-seats-item-tag{color:#999;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;line-height:",[0,28],";margin-bottom:",[0,4],";margin-left:",[0,6],"}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container .",[1],"select-seats-container .",[1],"select-seats-item .",[1],"select-seats-item-content .",[1],"select-seats-item-price{color:#666;font-size:",[0,20],";line-height:",[0,32],"}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container .",[1],"select-seats-container .",[1],"select-seats-item .",[1],"select-seats-item-content .",[1],"select-seats-item-price wx-text{font-size:",[0,24],"}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container .",[1],"select-seats-container .",[1],"select-seats-item .",[1],"select-seats-item-content .",[1],"select-seats-item-count{align-items:center;background-color:#fff;border-radius:",[0,12],";box-sizing:border-box;display:flex;flex-direction:row;height:",[0,60],";justify-content:space-between;padding:0 ",[0,12],";width:",[0,174],"}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container .",[1],"select-seats-container .",[1],"select-seats-item .",[1],"select-seats-item-content .",[1],"select-seats-item-count wx-image{height:",[0,36],";width:",[0,36],"}\n.",[1],"seat-opt-normal .",[1],"seat-opt-container .",[1],"select-seats-container .",[1],"select-seats-item .",[1],"select-seats-item-content .",[1],"select-seats-item-count wx-text{color:#222;font-size:",[0,28],"}\n.",[1],"seat-opt-normal .",[1],"select-seats-agreement{margin-top:",[0,24],";position:relative}\n.",[1],"seat-opt-normal .",[1],"select-seats-agreement wx-text{color:#999;flex:1;font-size:",[0,24],";line-height:",[0,25],"}\n.",[1],"seat-opt-normal .",[1],"select-seats-agreement .",[1],"switch{zoom:.6;position:absolute;right:0}\n.",[1],"seat-opt-normal .",[1],"select-seats-agreement .",[1],"switch::before{height:",[0,34],"!important;width:",[0,66],"!important}\n.",[1],"seat-opt-normal .",[1],"select-seats-agreement .",[1],"switch::after{height:",[0,30],"!important;width:",[0,30],"!important}\n.",[1],"seat-opt-normal .",[1],"seat-opt-normal-explain{align-items:center;display:flex;flex-direction:row;padding:",[0,18]," ",[0,24],"}\n.",[1],"seat-opt-normal .",[1],"seat-opt-normal-explain wx-text{color:#0777ee;font-size:",[0,24],";line-height:",[0,32],"}\n.",[1],"seat-opt-normal .",[1],"seat-opt-normal-explain wx-image{height:",[0,28],";margin-left:",[0,6],";width:",[0,28],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/buy/components/seat-opt-normal/seat-opt-normal.wxss:1:3847)",{path:"./train/pages/buy/components/seat-opt-normal/seat-opt-normal.wxss"});
}$gwx97_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_27 || [];
function gz$gwx97_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'select-seat'])
Z([3,'seat-content'])
Z([3,'seat-text'])
Z([3,'已选座位'])
Z([3,'seat-number'])
Z([a,[[6],[[7],[3,'selectSeatArr']],[3,'length']]])
Z([3,'/'])
Z([a,[[6],[[6],[[7],[3,'passenger']],[3,'selectedPassengers']],[3,'length']]])
Z([3,'个'])
Z([3,'passengerItem'])
Z([[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'selectedPassengers']],[3,'length']],[1,1]],[1,2],[1,1]])
Z([3,'index'])
Z([a,[3,'seat-list '],[[2,'?:'],[[2,'>'],[[7],[3,'passengerItem']],[1,0]],[1,'seat-list-2'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'selectedPassengers']],[3,'length']],[1,1]],[[2,'==='],[[7],[3,'passengerItem']],[1,0]]],[1,'seat-list-1'],[1,'']]])
Z([3,'seat-window seat-window-top'])
Z([3,'窗'])
Z([[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[1,4]],[1,3],[1,2]])
Z(z[11])
Z([3,'selectSeatRowLineHandler'])
Z([3,'img'])
Z([[2,'+'],[[7],[3,'index']],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]])
Z([[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[[7],[3,'index']]])
Z([[2,'+'],[[7],[3,'passengerItem']],[1,1]])
Z([3,'seat-image'])
Z([[6],[[6],[[7],[3,'seatIndex']],[3,'seatImageUrl']],[[2,'+'],[[7],[3,'index']],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]]])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'seatIndex']],[3,'seatImageType']],[[2,'+'],[[7],[3,'index']],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]]],[1,'2']],[1,'text-no-optional'],[1,'']],z[12][3],[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'seatIndex']],[3,'seatImageType']],[[2,'+'],[[7],[3,'index']],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]]],[1,'3']],[1,'text-select'],[1,'']]])
Z([a,[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[[7],[3,'index']]]])
Z([3,'seat-window seat-leads'])
Z([3,'过道'])
Z([[2,'?:'],[[2,'<'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[1,4]],[1,1],[1,2]])
Z(z[11])
Z(z[17])
Z(z[18])
Z([[2,'+'],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]])
Z([[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]]])
Z(z[21])
Z(z[22])
Z([[6],[[6],[[7],[3,'seatIndex']],[3,'seatImageUrl']],[[2,'+'],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]]])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'seatIndex']],[3,'seatImageType']],[[2,'+'],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]]],[1,'2']],[1,'text-no-optional'],[1,'']],z[12][3],[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'seatIndex']],[3,'seatImageType']],[[2,'+'],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]]],[1,'3']],[1,'text-select'],[1,'']]])
Z([a,[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]]]])
Z(z[13])
Z(z[14])
Z([3,'seat-tip'])
Z([a,[[6],[[7],[3,'selectSeat']],[3,'seatsChosenMsg']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_27=true;
var x=['./train/pages/buy/components/select-seat/select-seat.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_27_1()
var hAN=_n('view')
_rz(z,hAN,'class',0,e,s,gg)
var oBN=_n('view')
_rz(z,oBN,'class',1,e,s,gg)
var cCN=_n('view')
_rz(z,cCN,'class',2,e,s,gg)
var oDN=_oz(z,3,e,s,gg)
_(cCN,oDN)
var lEN=_n('text')
_rz(z,lEN,'class',4,e,s,gg)
var aFN=_oz(z,5,e,s,gg)
_(lEN,aFN)
_(cCN,lEN)
var tGN=_oz(z,6,e,s,gg)
_(cCN,tGN)
var eHN=_n('text')
var bIN=_oz(z,7,e,s,gg)
_(eHN,bIN)
_(cCN,eHN)
var oJN=_oz(z,8,e,s,gg)
_(cCN,oJN)
_(oBN,cCN)
var xKN=_v()
_(oBN,xKN)
var oLN=function(cNN,fMN,hON,gg){
var cQN=_n('view')
_rz(z,cQN,'class',12,cNN,fMN,gg)
var oRN=_n('view')
_rz(z,oRN,'class',13,cNN,fMN,gg)
var lSN=_n('view')
var aTN=_oz(z,14,cNN,fMN,gg)
_(lSN,aTN)
_(oRN,lSN)
_(cQN,oRN)
var tUN=_v()
_(cQN,tUN)
var eVN=function(oXN,bWN,xYN,gg){
var f1N=_mz(z,'view',['bindtap',17,'class',1,'data-index',2,'data-line',3,'data-row',4],[],oXN,bWN,gg)
var c2N=_mz(z,'image',['class',22,'src',1],[],oXN,bWN,gg)
_(f1N,c2N)
var h3N=_n('text')
_rz(z,h3N,'class',24,oXN,bWN,gg)
var o4N=_oz(z,25,oXN,bWN,gg)
_(h3N,o4N)
_(f1N,h3N)
_(xYN,f1N)
return xYN
}
tUN.wxXCkey=4
_2z(z,15,eVN,cNN,fMN,gg,tUN,'item','index','index')
var c5N=_n('view')
_rz(z,c5N,'class',26,cNN,fMN,gg)
var o6N=_n('view')
var l7N=_oz(z,27,cNN,fMN,gg)
_(o6N,l7N)
_(c5N,o6N)
_(cQN,c5N)
var a8N=_v()
_(cQN,a8N)
var t9N=function(bAO,e0N,oBO,gg){
var oDO=_mz(z,'view',['bindtap',30,'class',1,'data-index',2,'data-line',3,'data-row',4],[],bAO,e0N,gg)
var fEO=_mz(z,'image',['class',35,'src',1],[],bAO,e0N,gg)
_(oDO,fEO)
var cFO=_n('text')
_rz(z,cFO,'class',37,bAO,e0N,gg)
var hGO=_oz(z,38,bAO,e0N,gg)
_(cFO,hGO)
_(oDO,cFO)
_(oBO,oDO)
return oBO
}
a8N.wxXCkey=4
_2z(z,28,t9N,cNN,fMN,gg,a8N,'item','index','index')
var oHO=_n('view')
_rz(z,oHO,'class',39,cNN,fMN,gg)
var cIO=_n('view')
var oJO=_oz(z,40,cNN,fMN,gg)
_(cIO,oJO)
_(oHO,cIO)
_(cQN,oHO)
_(hON,cQN)
return hON
}
xKN.wxXCkey=4
_2z(z,10,oLN,e,s,gg,xKN,'passengerItem','index','index')
_(hAN,oBN)
var lKO=_n('view')
_rz(z,lKO,'class',41,e,s,gg)
var aLO=_oz(z,42,e,s,gg)
_(lKO,aLO)
_(hAN,lKO)
_(r,hAN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/select-seat/select-seat.wxml'] = [$gwx97_XC_27, './train/pages/buy/components/select-seat/select-seat.wxml'];else __wxAppCode__['train/pages/buy/components/select-seat/select-seat.wxml'] = $gwx97_XC_27( './train/pages/buy/components/select-seat/select-seat.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/buy/components/select-seat/select-seat.wxss'] = setCssToHead([".",[1],"select-seat{background:#fff;margin:",[0,20]," 0}\n.",[1],"select-seat .",[1],"seat-content{padding:",[0,30]," ",[0,24],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-text{color:#4d4d4d;font-size:",[0,30],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-text .",[1],"seat-number{color:#f24e4c;padding-left:",[0,20],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-window{align-items:center;background-image:linear-gradient(-180deg,hsla(0,0%,100%,.16),hsla(0,0%,91%,.16) 15%,hsla(0,0%,86%,.16) 84%,hsla(0,0%,100%,.16));border:1px solid;border-bottom:none;border-image:linear-gradient(hsla(0,0%,78%,0),hsla(0,0%,74%,.16) 35%,hsla(0,0%,63%,.16) 66%,hsla(0,0%,59%,0)) 1;border-top:none;color:#999;display:flex;font-size:",[0,28],";height:",[0,116],";justify-content:center;padding:0 ",[0,20],";width:",[0,26],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-window:not(:first-child){margin-left:",[0,26],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-leads{align-items:center;color:hsla(0,0%,60%,.49)}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list{display:flex;justify-content:center;margin-top:",[0,30],";position:relative}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list .",[1],"img{align-items:center;display:flex;height:",[0,116],";line-height:",[0,116],";position:relative}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list .",[1],"img .",[1],"seat-image{height:",[0,80],";margin-left:",[0,26],";width:",[0,60],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list .",[1],"img wx-text{color:#c4c6c7;font-size:",[0,30],";left:",[0,47],";position:absolute;top:",[0,-10],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list .",[1],"img .",[1],"text-no-optional{color:#e8e8e8}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list .",[1],"img .",[1],"text-select{color:#fff7e6}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list-1 .",[1],"seat-window-top{align-items:stretch;height:",[0,224],";line-height:",[0,116],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list-1 .",[1],"seat-leads{height:",[0,224],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list-2{height:0;margin-top:0;position:relative}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list-2 .",[1],"seat-window{background-image:none;border:none;border-image:none;padding:0 ",[0,20],";position:relative;top:",[0,-115],";width:",[0,30],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list-2 .",[1],"img{top:",[0,-115],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list-2 .",[1],"seat-leads{visibility:hidden}\n.",[1],"select-seat .",[1],"seat-tip{background:#fff8dc;border-bottom:",[0,1]," solid #f2e6b6;border-top:",[0,1]," solid #f2e6b6;color:#cca381;font-size:",[0,26],";height:",[0,76],";line-height:",[0,76],";padding-left:",[0,24],";text-align:left}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/buy/components/select-seat/select-seat.wxss:1:1235)",{path:"./train/pages/buy/components/select-seat/select-seat.wxss"});
}$gwx97_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_28 || [];
function gz$gwx97_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'showDiscountList'])
Z([3,'list-bar'])
Z([[2,'==='],[[6],[[6],[[7],[3,'passenger']],[3,'selectedPassengers']],[3,'length']],[1,0]])
Z([3,'coupon-badge hair-border'])
Z([3,'惠'])
Z([a,[[2,'||'],[[6],[[7],[3,'selectedDiscount']],[3,'discountTitle']],[1,'优惠']]])
Z([[2,'==='],[[6],[[7],[3,'usableDiscountList']],[3,'length']],[1,0]])
Z([3,'coupon-txt no-discount'])
Z([3,'暂无可用优惠'])
Z([[6],[[7],[3,'selectedDiscount']],[3,'reducedPrice']])
Z([3,'coupon-txt angle-right'])
Z([a,[[2,'+'],[1,'- ¥ '],[[2,'/'],[[6],[[7],[3,'selectedDiscount']],[3,'reducedPrice']],[1,100]]]])
Z([3,'coupon-txt no-discount angle-right'])
Z([3,'不使用优惠'])
Z([3,'cancelDiscountSelection'])
Z([3,'action-panel-mask'])
Z([[2,'!'],[[7],[3,'isShowTrainDiscount']]])
Z([a,[3,'action-panel '],[[2,'?:'],[[7],[3,'isShowTrainDiscount']],[1,''],[1,'action-panel__hide']]])
Z([3,'action-panel-hd hair-bottom'])
Z([3,'可用优惠'])
Z(z[14])
Z([3,'action-panel-right'])
Z([3,'取消'])
Z([3,'coupon-container'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'usableDiscountList']])
Z([3,'unique'])
Z([3,'selectDiscountHandler'])
Z([3,'coupon-ticket'])
Z([[7],[3,'index']])
Z([3,'coupon-ticket-left'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'iconText']],[1,'折']])
Z([3,'coupon-ticket-num'])
Z([a,[[6],[[7],[3,'item']],[3,'value']]])
Z([3,'discount-unit'])
Z([3,'折'])
Z(z[33])
Z([3,'¥'])
Z([a,z[34][1]])
Z([a,[[6],[[7],[3,'item']],[3,'requirementDesc']]])
Z([3,'coupon-ticket-bottom tc'])
Z([a,[[6],[[7],[3,'item']],[3,'deadlineDesc']]])
Z([3,'coupon-ticket-right'])
Z([3,'angle-check-mark'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'activityId']],[[6],[[7],[3,'userSelectedDiscount']],[3,'activityId']]])
Z([3,'coupon-ticket-title'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([a,[[6],[[7],[3,'item']],[3,'activeRuleDesc']]])
Z([3,'coupon-ticket-bottom'])
Z([a,[[6],[[7],[3,'item']],[3,'endTimeDesc']]])
Z([3,'action-panel-footer hair-top'])
Z([3,'confirmDiscountSelection'])
Z([3,'action-panel-button'])
Z([3,'确定'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_28=true;
var x=['./train/pages/buy/components/train-extendInfo/train-extendInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_28_1()
var eNO=_n('view')
var bOO=_mz(z,'view',['bindtap',0,'class',1,'hidden',1],[],e,s,gg)
var xQO=_n('view')
_rz(z,xQO,'class',3,e,s,gg)
var oRO=_oz(z,4,e,s,gg)
_(xQO,oRO)
_(bOO,xQO)
var fSO=_n('text')
var cTO=_oz(z,5,e,s,gg)
_(fSO,cTO)
_(bOO,fSO)
var oPO=_v()
_(bOO,oPO)
if(_oz(z,6,e,s,gg)){oPO.wxVkey=1
var hUO=_n('text')
_rz(z,hUO,'class',7,e,s,gg)
var oVO=_oz(z,8,e,s,gg)
_(hUO,oVO)
_(oPO,hUO)
}
else if(_oz(z,9,e,s,gg)){oPO.wxVkey=2
var cWO=_n('text')
_rz(z,cWO,'class',10,e,s,gg)
var oXO=_oz(z,11,e,s,gg)
_(cWO,oXO)
_(oPO,cWO)
}
else{oPO.wxVkey=3
var lYO=_n('text')
_rz(z,lYO,'class',12,e,s,gg)
var aZO=_oz(z,13,e,s,gg)
_(lYO,aZO)
_(oPO,lYO)
}
oPO.wxXCkey=1
_(eNO,bOO)
var t1O=_mz(z,'view',['bindtap',14,'class',1,'hidden',2],[],e,s,gg)
_(eNO,t1O)
var e2O=_n('view')
_rz(z,e2O,'class',17,e,s,gg)
var b3O=_n('view')
_rz(z,b3O,'class',18,e,s,gg)
var o4O=_n('text')
var x5O=_oz(z,19,e,s,gg)
_(o4O,x5O)
_(b3O,o4O)
var o6O=_mz(z,'text',['bindtap',20,'class',1],[],e,s,gg)
var f7O=_oz(z,22,e,s,gg)
_(o6O,f7O)
_(b3O,o6O)
_(e2O,b3O)
var c8O=_n('view')
_rz(z,c8O,'class',23,e,s,gg)
var h9O=_v()
_(c8O,h9O)
var o0O=function(oBP,cAP,lCP,gg){
var tEP=_mz(z,'view',['bindtap',28,'class',1,'data-index',2],[],oBP,cAP,gg)
var eFP=_n('view')
_rz(z,eFP,'class',31,oBP,cAP,gg)
var bGP=_v()
_(eFP,bGP)
if(_oz(z,32,oBP,cAP,gg)){bGP.wxVkey=1
var oHP=_n('view')
_rz(z,oHP,'class',33,oBP,cAP,gg)
var xIP=_n('text')
var oJP=_oz(z,34,oBP,cAP,gg)
_(xIP,oJP)
_(oHP,xIP)
var fKP=_n('text')
_rz(z,fKP,'class',35,oBP,cAP,gg)
var cLP=_oz(z,36,oBP,cAP,gg)
_(fKP,cLP)
_(oHP,fKP)
_(bGP,oHP)
}
else{bGP.wxVkey=2
var hMP=_n('view')
_rz(z,hMP,'class',37,oBP,cAP,gg)
var oNP=_oz(z,38,oBP,cAP,gg)
_(hMP,oNP)
var cOP=_n('text')
var oPP=_oz(z,39,oBP,cAP,gg)
_(cOP,oPP)
_(hMP,cOP)
_(bGP,hMP)
}
var lQP=_n('text')
var aRP=_oz(z,40,oBP,cAP,gg)
_(lQP,aRP)
_(eFP,lQP)
var tSP=_n('view')
_rz(z,tSP,'class',41,oBP,cAP,gg)
var eTP=_oz(z,42,oBP,cAP,gg)
_(tSP,eTP)
_(eFP,tSP)
bGP.wxXCkey=1
_(tEP,eFP)
var bUP=_n('view')
_rz(z,bUP,'class',43,oBP,cAP,gg)
var oVP=_mz(z,'view',['class',44,'hidden',1],[],oBP,cAP,gg)
var xWP=_n('view')
_(oVP,xWP)
_(bUP,oVP)
var oXP=_n('view')
_rz(z,oXP,'class',46,oBP,cAP,gg)
var fYP=_oz(z,47,oBP,cAP,gg)
_(oXP,fYP)
_(bUP,oXP)
var cZP=_n('view')
var h1P=_oz(z,48,oBP,cAP,gg)
_(cZP,h1P)
_(bUP,cZP)
var o2P=_n('view')
_rz(z,o2P,'class',49,oBP,cAP,gg)
var c3P=_oz(z,50,oBP,cAP,gg)
_(o2P,c3P)
_(bUP,o2P)
_(tEP,bUP)
_(lCP,tEP)
return lCP
}
h9O.wxXCkey=2
_2z(z,26,o0O,e,s,gg,h9O,'item','index','unique')
_(e2O,c8O)
var o4P=_n('view')
_rz(z,o4P,'class',51,e,s,gg)
var l5P=_mz(z,'button',['bindtap',52,'class',1],[],e,s,gg)
var a6P=_oz(z,54,e,s,gg)
_(l5P,a6P)
_(o4P,l5P)
_(e2O,o4P)
_(eNO,e2O)
_(r,eNO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/train-extendInfo/train-extendInfo.wxml'] = [$gwx97_XC_28, './train/pages/buy/components/train-extendInfo/train-extendInfo.wxml'];else __wxAppCode__['train/pages/buy/components/train-extendInfo/train-extendInfo.wxml'] = $gwx97_XC_28( './train/pages/buy/components/train-extendInfo/train-extendInfo.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/buy/components/train-extendInfo/train-extendInfo.wxss'] = setCssToHead(["body,body{background-color:#f4f4f4;height:100%}\nwx-button{margin:0;padding:0}\nwx-button,wx-button:after,wx-image{border:0}\nwx-image{margin:0;padding:0;vertical-align:middle}\n.",[1],"list-bar{align-items:center;background:#fff;color:#888;display:flex;font-size:",[0,30],";height:",[0,88],";line-height:",[0,88],";margin:",[0,20]," 0;padding:0 ",[0,32],"}\n.",[1],"angle-right:after{border-right:",[0,2]," solid #888;border-top:",[0,2]," solid #888;content:\x22\x22;display:block;float:right;height:",[0,14],";margin-left:",[0,8],";opacity:.7;position:relative;top:",[0,36],";transform:rotate(45deg);width:",[0,14],"}\n.",[1],"action-panel-mask{background:#000;height:100%;left:0;opacity:.5;position:fixed;top:0;width:100%;z-index:104}\n.",[1],"action-panel{background:#fff;bottom:0;box-sizing:border-box;left:0;position:fixed;transition:all .25s ease-in-out;width:100%;z-index:105}\n.",[1],"action-panel__hide{transform:translate(0,100%)}\n.",[1],"action-panel-hd{color:#888;font-size:",[0,32],";height:",[0,90],";line-height:",[0,90],";position:relative;text-align:center}\n.",[1],"action-panel-right{color:#b2b2b2;font-size:",[0,30],";height:100%;position:absolute;right:0;top:0;width:",[0,120],"}\n.",[1],"action-panel-footer{box-sizing:border-box;height:",[0,136],";height:calc(",[0,136]," + env(safe-area-inset-bottom) / 2);height:calc(",[0,136]," + constant(safe-area-inset-bottom) / 2);padding:",[0,30]," 0 calc(constant(safe-area-inset-bottom) / 2);position:relative}\n.",[1],"action-panel-button{background-color:#f24e4c;color:#fff;font-size:",[0,36],";margin:0 ",[0,32],"}\n.",[1],"hair-border:before{border:1px solid #eee;content:\x22\x22;display:block;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:left top;width:200%}\n.",[1],"hair-top:before{top:0}\n.",[1],"hair-bottom:after,.",[1],"hair-top:before{background-color:#eee;content:\x22\x22;display:block;height:",[0,1],";left:0;position:absolute;transform:scaleY(.5);transform-origin:left bottom;width:200%}\n.",[1],"hair-bottom:after{bottom:0}\n.",[1],"coupon-badge,.",[1],"tc{text-align:center}\n.",[1],"coupon-badge{box-sizing:border-box;color:#f24e4c;display:inline-block;font-size:",[0,24],";line-height:1;margin-right:",[0,12],";padding:",[0,3],";position:relative;top:",[0,-1],"}\n.",[1],"coupon-badge:before{border-color:#f24e4c;border-radius:",[0,12],"}\n.",[1],"coupon-txt{color:#b2b2b2;flex:1;text-align:right}\n.",[1],"coupon-container{height:",[0,522],";overflow-y:auto;padding:",[0,32]," ",[0,32]," 0}\n.",[1],"coupon-ticket{box-sizing:border-box;color:#999;display:flex;font-size:",[0,24],";height:",[0,232],";margin-bottom:",[0,32],";overflow:hidden;position:relative;width:100%}\n.",[1],"coupon-ticket:after,.",[1],"coupon-ticket:before{background-color:#fff;border:",[0,1]," solid #eee;border-radius:50%;content:\x22\x22;display:block;height:",[0,24],";left:",[0,198],";position:absolute;width:",[0,24],";z-index:2}\n.",[1],"coupon-ticket:before{top:",[0,-12],"}\n.",[1],"coupon-ticket:after{bottom:",[0,-12],"}\n.",[1],"coupon-ticket-left{border:1px solid #eee;border-bottom-left-radius:",[0,16],";border-right:none;border-top-left-radius:",[0,16],";box-sizing:border-box;flex-shrink:0;height:100%;padding-left:",[0,32],";padding-top:",[0,28],";position:relative;width:",[0,210],"}\n.",[1],"coupon-ticket-left:before{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSIxMjAiPjxjaXJjbGUgY3g9IjIwIiBjeT0iMjAiIHI9IjIwIiBmaWxsPSIjZWVlIi8+PC9zdmc+);background-position:50% 10%;background-repeat:repeat-y;background-size:100% auto;content:\x22\x22;display:block;height:100%;position:absolute;right:",[0,-6],";top:0;width:",[0,6],";z-index:1}\n.",[1],"coupon-ticket-right{border:1px solid #eee;border-bottom-right-radius:",[0,16],";border-left:none;border-top-right-radius:",[0,16],";box-sizing:border-box;height:100%;overflow:hidden;padding-left:",[0,32],";padding-top:",[0,28],";position:relative;width:100%}\n.",[1],"coupon-ticket-right .",[1],"coupon-ticket-bottom{padding-left:",[0,32],"}\n.",[1],"coupon-ticket-bottom{background-color:#f7f7f7;bottom:0;height:",[0,54],";left:0;line-height:",[0,54],";position:absolute;width:100%}\n.",[1],"coupon-ticket-title{color:#353535;font-size:",[0,36],"}\n.",[1],"coupon-ticket-num{color:#f24e4c;font-size:",[0,36],";line-height:1}\n.",[1],"coupon-ticket-num wx-text{font-size:",[0,90],"}\n.",[1],"angle-check-mark{background-color:#ff7710;height:",[0,100],";position:absolute;right:",[0,-50],";top:",[0,-50],";transform:rotate(45deg);width:",[0,100],"}\n.",[1],"angle-check-mark:before{border-bottom:",[0,5]," solid #fff;border-left:",[0,5]," solid #fff;bottom:",[0,14],";box-sizing:border-box;content:\x22\x22;display:block;height:",[0,16],";left:",[0,34],";position:absolute;transform:rotate(-90deg);width:",[0,24],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/buy/components/train-extendInfo/train-extendInfo.wxss:1:3763)",{path:"./train/pages/buy/components/train-extendInfo/train-extendInfo.wxss"});
}$gwx97_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_29 || [];
function gz$gwx97_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'train-head'])
Z([3,'from-station'])
Z([3,'station-name'])
Z([a,[[6],[[7],[3,'trainInfo']],[3,'from_station_name']]])
Z([3,'station-date'])
Z([a,[[6],[[7],[3,'trainInfo']],[3,'start_time']]])
Z([3,'showTimeTable'])
Z([3,'traincode-info'])
Z([3,'traincode-name'])
Z([a,[[6],[[7],[3,'trainInfo']],[3,'train_code']]])
Z([3,'traincode-time-table-border'])
Z([3,'traincode-time-table'])
Z([3,'时刻表'])
Z([3,'to-station'])
Z(z[2])
Z([a,[[6],[[7],[3,'trainInfo']],[3,'to_station_name']]])
Z(z[4])
Z([a,[[6],[[7],[3,'trainInfo']],[3,'arrive_time']]])
Z([[2,'!=='],[[6],[[7],[3,'trainInfo']],[3,'day_diff']],[1,'0']])
Z([3,'diff-date'])
Z([a,[3,'+'],[[6],[[7],[3,'trainInfo']],[3,'day_diff']]])
Z([3,'closeTimeTable'])
Z([[7],[3,'timeTable']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_29=true;
var x=['./train/pages/buy/components/train-head/train-head.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_29_1()
var e8P=_n('view')
var b9P=_n('view')
_rz(z,b9P,'class',0,e,s,gg)
var o0P=_n('view')
_rz(z,o0P,'class',1,e,s,gg)
var xAQ=_n('view')
_rz(z,xAQ,'class',2,e,s,gg)
var oBQ=_oz(z,3,e,s,gg)
_(xAQ,oBQ)
_(o0P,xAQ)
var fCQ=_n('view')
_rz(z,fCQ,'class',4,e,s,gg)
var cDQ=_oz(z,5,e,s,gg)
_(fCQ,cDQ)
_(o0P,fCQ)
_(b9P,o0P)
var hEQ=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var oFQ=_n('view')
_rz(z,oFQ,'class',8,e,s,gg)
var cGQ=_oz(z,9,e,s,gg)
_(oFQ,cGQ)
_(hEQ,oFQ)
var oHQ=_n('view')
var lIQ=_n('view')
_rz(z,lIQ,'class',10,e,s,gg)
_(oHQ,lIQ)
var aJQ=_n('view')
_rz(z,aJQ,'class',11,e,s,gg)
var tKQ=_oz(z,12,e,s,gg)
_(aJQ,tKQ)
_(oHQ,aJQ)
_(hEQ,oHQ)
_(b9P,hEQ)
var eLQ=_n('view')
_rz(z,eLQ,'class',13,e,s,gg)
var bMQ=_n('view')
_rz(z,bMQ,'class',14,e,s,gg)
var oNQ=_oz(z,15,e,s,gg)
_(bMQ,oNQ)
_(eLQ,bMQ)
var xOQ=_n('view')
_rz(z,xOQ,'class',16,e,s,gg)
var fQQ=_oz(z,17,e,s,gg)
_(xOQ,fQQ)
var oPQ=_v()
_(xOQ,oPQ)
if(_oz(z,18,e,s,gg)){oPQ.wxVkey=1
var cRQ=_n('text')
_rz(z,cRQ,'class',19,e,s,gg)
var hSQ=_oz(z,20,e,s,gg)
_(cRQ,hSQ)
_(oPQ,cRQ)
}
oPQ.wxXCkey=1
_(eLQ,xOQ)
_(b9P,eLQ)
_(e8P,b9P)
var oTQ=_mz(z,'time-table',['bindcloseTimeTable',21,'timeTable',1],[],e,s,gg)
_(e8P,oTQ)
_(r,e8P)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/train-head/train-head.wxml'] = [$gwx97_XC_29, './train/pages/buy/components/train-head/train-head.wxml'];else __wxAppCode__['train/pages/buy/components/train-head/train-head.wxml'] = $gwx97_XC_29( './train/pages/buy/components/train-head/train-head.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/buy/components/train-head/train-head.wxss'] = setCssToHead([".",[1],"train-head{background:#fff;display:flex}\n.",[1],"train-head .",[1],"from-station,.",[1],"train-head .",[1],"to-station{flex:1;line-height:1;padding:",[0,6]," 0 ",[0,32],"}\n.",[1],"train-head .",[1],"from-station .",[1],"station-name,.",[1],"train-head .",[1],"to-station .",[1],"station-name{color:#353535;font-size:",[0,28],";line-height:",[0,40],"}\n.",[1],"train-head .",[1],"from-station .",[1],"station-date,.",[1],"train-head .",[1],"to-station .",[1],"station-date{color:#000;font-size:",[0,48],";line-height:",[0,66],"}\n.",[1],"train-head .",[1],"from-station{text-align:right}\n.",[1],"train-head .",[1],"diff-date{color:#888;font-size:",[0,22],"}\n.",[1],"train-head .",[1],"traincode-info{padding:0 ",[0,86],";text-align:center}\n.",[1],"train-head .",[1],"traincode-info .",[1],"traincode-name{color:#888;font-size:",[0,22],";line-height:",[0,32],";margin-top:",[0,10],"}\n.",[1],"train-head .",[1],"traincode-info .",[1],"traincode-time-table-border{background:#888;height:",[0,1],";margin:",[0,22]," auto 0;position:relative;width:",[0,208],";z-index:98}\n.",[1],"train-head .",[1],"traincode-info .",[1],"traincode-time-table{background:#fff;border:1px solid #888;border-radius:",[0,6],";color:#353535;font-size:",[0,24],";height:",[0,36],";line-height:",[0,36],";margin:0 auto;position:relative;top:",[0,-18],";width:",[0,120],";z-index:99}\n",],undefined,{path:"./train/pages/buy/components/train-head/train-head.wxss"});
}$gwx97_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_30 || [];
function gz$gwx97_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'seatList']],[3,'length']])
Z([3,'train-seats-scroll-container'])
Z([[7],[3,'scrollLeft']])
Z([3,'true'])
Z([3,'train-seats-container'])
Z([3,'index'])
Z([3,'seat'])
Z([[7],[3,'seatList']])
Z(z[5])
Z([3,'clickSeat'])
Z([a,[3,'train-seats-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'selectedSeat']],[3,'seat_type_name']],[[6],[[7],[3,'seat']],[3,'seat_type_name']]],[1,'train-seats-item-select'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'seat']],[3,'seatBookable']]],[[2,'!'],[[6],[[7],[3,'seat']],[3,'canGrabTicket']]]],[1,'train-seats-disable'],[1,'']]])
Z([[2,'||'],[[6],[[7],[3,'seat']],[3,'seatBookable']],[[6],[[7],[3,'seat']],[3,'canGrabTicket']]])
Z([[7],[3,'index']])
Z([[7],[3,'seat']])
Z([[2,'==='],[[6],[[7],[3,'selectedSeat']],[3,'seat_type_name']],[[6],[[7],[3,'seat']],[3,'seat_type_name']]])
Z([3,'train-seats-item-selected-icon'])
Z([3,'https://p0.meituan.net/travelcube/79d20bc02c9dcf85234aca37cca03e18749.png@48w_48h_80q'])
Z([3,'train-seats-title'])
Z([3,'train-seats-name'])
Z([a,[[6],[[7],[3,'seat']],[3,'seat_type_name']]])
Z([[2,'&&'],[[6],[[7],[3,'seat']],[3,'isSupportStudent']],[[7],[3,'isStudent']]])
Z([3,'train-seats-student'])
Z([3,'学'])
Z([3,'train-seats-price'])
Z([a,[3,'¥'],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'seat']],[3,'isSupportStudent']],[[7],[3,'isStudent']]],[[6],[[7],[3,'seat']],[3,'studentPrice']]],[[6],[[7],[3,'seat']],[3,'studentPrice']],[[6],[[7],[3,'seat']],[3,'seat_price']]]])
Z([a,[3,'train-seats-yupiao '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'seat']],[3,'seatBookable']]],[[6],[[7],[3,'seat']],[3,'canGrabTicket']]],[1,'train-seats-yupiao-grab'],[1,'']]])
Z([a,[[6],[[7],[3,'seat']],[3,'seatCountText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_30=true;
var x=['./train/pages/buy/components/train-seats/train-seats.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_30_1()
var oVQ=_v()
_(r,oVQ)
if(_oz(z,0,e,s,gg)){oVQ.wxVkey=1
var lWQ=_mz(z,'scroll-view',['class',1,'scrollLeft',1,'scrollX',2],[],e,s,gg)
var aXQ=_n('view')
_rz(z,aXQ,'class',4,e,s,gg)
var tYQ=_v()
_(aXQ,tYQ)
var eZQ=function(o2Q,b1Q,x3Q,gg){
var f5Q=_mz(z,'view',['bindtap',9,'class',1,'data-clickable',2,'data-index',3,'data-seat',4],[],o2Q,b1Q,gg)
var c6Q=_v()
_(f5Q,c6Q)
if(_oz(z,14,o2Q,b1Q,gg)){c6Q.wxVkey=1
var h7Q=_mz(z,'image',['class',15,'src',1],[],o2Q,b1Q,gg)
_(c6Q,h7Q)
}
var o8Q=_n('view')
_rz(z,o8Q,'class',17,o2Q,b1Q,gg)
var o0Q=_n('text')
_rz(z,o0Q,'class',18,o2Q,b1Q,gg)
var lAR=_oz(z,19,o2Q,b1Q,gg)
_(o0Q,lAR)
_(o8Q,o0Q)
var c9Q=_v()
_(o8Q,c9Q)
if(_oz(z,20,o2Q,b1Q,gg)){c9Q.wxVkey=1
var aBR=_n('view')
_rz(z,aBR,'class',21,o2Q,b1Q,gg)
var tCR=_oz(z,22,o2Q,b1Q,gg)
_(aBR,tCR)
_(c9Q,aBR)
}
c9Q.wxXCkey=1
_(f5Q,o8Q)
var eDR=_n('text')
_rz(z,eDR,'class',23,o2Q,b1Q,gg)
var bER=_oz(z,24,o2Q,b1Q,gg)
_(eDR,bER)
_(f5Q,eDR)
var oFR=_n('text')
_rz(z,oFR,'class',25,o2Q,b1Q,gg)
var xGR=_oz(z,26,o2Q,b1Q,gg)
_(oFR,xGR)
_(f5Q,oFR)
c6Q.wxXCkey=1
c6Q.wxXCkey=3
_(x3Q,f5Q)
return x3Q
}
tYQ.wxXCkey=4
_2z(z,7,eZQ,e,s,gg,tYQ,'seat','index','index')
_(lWQ,aXQ)
_(oVQ,lWQ)
}
oVQ.wxXCkey=1
oVQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/train-seats/train-seats.wxml'] = [$gwx97_XC_30, './train/pages/buy/components/train-seats/train-seats.wxml'];else __wxAppCode__['train/pages/buy/components/train-seats/train-seats.wxml'] = $gwx97_XC_30( './train/pages/buy/components/train-seats/train-seats.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/buy/components/train-seats/train-seats.wxss'] = setCssToHead([".",[1],"train-seats-scroll-container{margin:",[0,20]," 0}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container{display:flex}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-item{background-color:#fff;display:flex;flex:1;flex-direction:column;height:",[0,140],";justify-content:center;min-width:calc(100%/4.5);position:relative}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-item:not(:last-child){margin-right:",[0,1],"}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-item-select{border:",[0,1]," solid #ffc300;box-sizing:border-box}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-item-selected-icon{height:",[0,32],";position:absolute;right:0;top:0;width:",[0,32],"}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-name{color:#333;font-size:",[0,28],";text-align:center}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-title{align-items:center;display:flex;flex-direction:row;justify-content:center}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-student{align-items:center;border:",[0,1]," solid #ccc;border-radius:",[0,6],";color:#666;display:flex;flex-direction:row;font-size:",[0,20],";height:",[0,28],";justify-content:center;margin-left:",[0,4],";width:",[0,28],"}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-price{color:#f24e4c;font-size:",[0,24],";margin:",[0,3]," 0;text-align:center}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-yupiao{color:#333;font-size:",[0,24],";text-align:center}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-yupiao-grab{color:#f24e4c}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-disable .",[1],"train-seats-name,.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-disable .",[1],"train-seats-price,.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-disable .",[1],"train-seats-yupiao{color:#ccc}\n",],undefined,{path:"./train/pages/buy/components/train-seats/train-seats.wxss"});
}$gwx97_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_31 || [];
function gz$gwx97_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([[7],[3,'enablePageScrollY']])
Z([[6],[[7],[3,'trainInfo']],[3,'trainInfo']])
Z([3,'buy-tips'])
Z([[2,'!'],[[2,'>'],[[6],[[7],[3,'tips']],[3,'length']],[1,0]]])
Z([3,'tip'])
Z([[7],[3,'tips']])
Z([3,'unique'])
Z([3,'tips-item'])
Z([a,[[2,'?:'],[[2,'>'],[[6],[[7],[3,'tips']],[3,'length']],[1,1]],[[2,'+'],[[2,'+'],[[7],[3,'index']],[1,1]],[1,'. ']],[1,'']],[[7],[3,'tip']]])
Z([3,'selectSeatHandler'])
Z([[7],[3,'isStudent']])
Z([[6],[[7],[3,'trainInfo']],[3,'seats']])
Z([[7],[3,'currentSeat']])
Z([[7],[3,'isForce12306']])
Z([3,'handleLogin'])
Z([1,true])
Z([[7],[3,'account12306']])
Z([3,'addAdultHandler'])
Z([3,'addChildHandler'])
Z([3,'delPassengerHandler'])
Z([[7],[3,'isPassengerPullTriggered']])
Z([[7],[3,'passenger']])
Z([[7],[3,'studentDescriptionLink']])
Z([[7],[3,'isShowNormalSeatModule']])
Z([3,'addSelectSeatHandler'])
Z([3,'hangeAgreementStatuHandler'])
Z([3,'minusSelectSeatHandler'])
Z([[7],[3,'customeSeatList']])
Z([[7],[3,'normalSelectInfo']])
Z([[7],[3,'selectNormalSeatCount']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'chooseSeatsChannelSwitch']],[[7],[3,'showSeatsChosenBar']]],[[2,'!=='],[[6],[[7],[3,'seatIndex']],[3,'seat_type']],[1,'wz']]])
Z([3,'selectSeatRowLineHandler'])
Z(z[22])
Z([[7],[3,'seatIndex']])
Z([[7],[3,'selectSeat']])
Z([[7],[3,'selectSeatArr']])
Z([3,'lxPhoneHandler'])
Z([3,'buy-tel'])
Z([3,'联系手机'])
Z([3,'handlePersonPhoneBlur'])
Z([3,'handlePersonPhoneFocus'])
Z([3,'inputPersonTelHanler'])
Z([3,'person-tel'])
Z([3,'11位手机号，接收短信通知'])
Z([3,'passenger-placeholder'])
Z([3,'number'])
Z([[7],[3,'phone']])
Z([3,'clearPhoneHandler'])
Z([3,'clear-person-tel'])
Z([[2,'==='],[[6],[[7],[3,'phone']],[3,'length']],[1,0]])
Z([3,'https://p0.meituan.net/travelcube/83ca764bd3fc487f806f096521813b3c361.png@32w_32h_80q'])
Z([3,'getPhoneNumber'])
Z([3,'phone-btn'])
Z(z[52])
Z([3,'phone-btn-image'])
Z([3,'https://p1.meituan.net/travelcube/8a71a1904e495510399a7ec69d5aac8c1170.png@32w_32h_80q'])
Z([3,'refreshExtendInfo'])
Z([[7],[3,'isShowTrainDiscount']])
Z(z[22])
Z([[7],[3,'selectedDiscount']])
Z([[7],[3,'usableDiscountList']])
Z([[7],[3,'userSelectedDiscount']])
Z([3,'buy-terms'])
Z([3,'goBuyTermsHandler'])
Z([3,'question-icon'])
Z([3,'https://p0.meituan.net/travelcube/46ffa11339b8500c75406cc983ec6500448.png@26w_26h_80q'])
Z(z[64])
Z([3,'预订须知'])
Z([3,'showPayDetailHandler'])
Z([3,'submitOrderHandler'])
Z([[7],[3,'orderCoupon']])
Z([[7],[3,'orderPrice']])
Z([[7],[3,'payDetail']])
Z([[7],[3,'payDetailText']])
Z([3,'fillPassengerIdNoHandler'])
Z([3,'showFillPassengerIdHandler'])
Z([[7],[3,'fillPassengerInfo']])
Z([3,'gotoSubmitOrderHandler'])
Z([3,'showPaperInfoConfirmHandler'])
Z([[7],[3,'paperInfoConfirm']])
Z([3,'zan-dialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_31=true;
var x=['./train/pages/buy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_31_1()
var fIR=_mz(z,'scroll-view',['class',0,'scrollY',1],[],e,s,gg)
var cMR=_n('train-head')
_rz(z,cMR,'trainInfo',2,e,s,gg)
_(fIR,cMR)
var oNR=_mz(z,'view',['class',3,'hidden',1],[],e,s,gg)
var lOR=_v()
_(oNR,lOR)
var aPR=function(eRR,tQR,bSR,gg){
var xUR=_n('view')
_rz(z,xUR,'class',8,eRR,tQR,gg)
var oVR=_oz(z,9,eRR,tQR,gg)
_(xUR,oVR)
_(bSR,xUR)
return bSR
}
lOR.wxXCkey=2
_2z(z,6,aPR,e,s,gg,lOR,'tip','index','unique')
_(fIR,oNR)
var fWR=_mz(z,'train-seats',['bindclickSeat',10,'isStudent',1,'seats',2,'selectedSeat',3],[],e,s,gg)
_(fIR,fWR)
var cJR=_v()
_(fIR,cJR)
if(_oz(z,14,e,s,gg)){cJR.wxVkey=1
var cXR=_mz(z,'submit-12306',['bind:login',15,'isShowFreeLogin',1,'username',2],[],e,s,gg)
_(cJR,cXR)
}
var hYR=_mz(z,'passenger-selected',['bindaddAdult',18,'bindaddChild',1,'binddelPassenger',2,'isPassengerPullTriggered',3,'passenger',4,'studentDescriptionLink',5],[],e,s,gg)
_(fIR,hYR)
var hKR=_v()
_(fIR,hKR)
if(_oz(z,24,e,s,gg)){hKR.wxVkey=1
var oZR=_mz(z,'seat-opt-normal',['bindaddSelectSeat',25,'bindchangeAgreementStatus',1,'bindminusSelectSeat',2,'customeSeatList',3,'normalSeatInfo',4,'selectNormalSeatCount',5],[],e,s,gg)
_(hKR,oZR)
}
var oLR=_v()
_(fIR,oLR)
if(_oz(z,31,e,s,gg)){oLR.wxVkey=1
var c1R=_mz(z,'select-seat',['bindselectSeatRow',32,'passenger',1,'seatIndex',2,'selectSeat',3,'selectSeatArr',4],[],e,s,gg)
_(oLR,c1R)
}
var o2R=_mz(z,'view',['bindtap',37,'class',1],[],e,s,gg)
var l3R=_n('text')
var a4R=_oz(z,39,e,s,gg)
_(l3R,a4R)
_(o2R,l3R)
var t5R=_mz(z,'input',['bindblur',40,'bindfocus',1,'bindinput',2,'class',3,'placeholder',4,'placeholderClass',5,'type',6,'value',7],[],e,s,gg)
_(o2R,t5R)
var e6R=_mz(z,'image',['bindtap',48,'class',1,'hidden',2,'src',3],[],e,s,gg)
_(o2R,e6R)
var b7R=_mz(z,'button',['bindgetphonenumber',52,'class',1,'openType',2],[],e,s,gg)
var o8R=_mz(z,'image',['class',55,'src',1],[],e,s,gg)
_(b7R,o8R)
_(o2R,b7R)
_(fIR,o2R)
var x9R=_mz(z,'train-extendInfo',['bindrefreshExtendInfo',57,'isShowTrainDiscount',1,'passenger',2,'selectedDiscount',3,'usableDiscountList',4,'userSelectedDiscount',5],[],e,s,gg)
_(fIR,x9R)
var o0R=_n('view')
_rz(z,o0R,'class',63,e,s,gg)
var fAS=_mz(z,'image',['catchtap',64,'class',1,'src',2],[],e,s,gg)
_(o0R,fAS)
var cBS=_n('text')
_rz(z,cBS,'catchtap',67,e,s,gg)
var hCS=_oz(z,68,e,s,gg)
_(cBS,hCS)
_(o0R,cBS)
_(fIR,o0R)
var oDS=_mz(z,'pay-detail',['bindshowPayDetail',69,'bindsubmitOrder',1,'orderCoupon',2,'orderPrice',3,'payDetail',4,'payDetailText',5],[],e,s,gg)
_(fIR,oDS)
var cES=_mz(z,'fill-passenger-id',['bindfillPassengerIdNo',75,'bindshowFillPassengerId',1,'fillPassengerInfo',2],[],e,s,gg)
_(fIR,cES)
var oFS=_mz(z,'paper-info-confirm',['bindgotoSubmitOrder',78,'bindpaperInfoConfirm',1,'paperInfoConfirm',2],[],e,s,gg)
_(fIR,oFS)
var lGS=_n('zan-dialog')
_rz(z,lGS,'id',81,e,s,gg)
_(fIR,lGS)
cJR.wxXCkey=1
cJR.wxXCkey=3
hKR.wxXCkey=1
hKR.wxXCkey=3
oLR.wxXCkey=1
oLR.wxXCkey=3
_(r,fIR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/index.wxml'] = [$gwx97_XC_31, './train/pages/buy/index.wxml'];else __wxAppCode__['train/pages/buy/index.wxml'] = $gwx97_XC_31( './train/pages/buy/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/buy/index.wxss'] = setCssToHead(["body,body{background-color:#f4f4f4;height:100%}\nwx-button{margin:0;padding:0}\nwx-button,wx-button:after,wx-image{border:0}\nwx-image{margin:0;padding:0;vertical-align:middle}\n.",[1],"list-bar{align-items:center;background:#fff;color:#888;display:flex;font-size:",[0,30],";height:",[0,88],";line-height:",[0,88],";margin:",[0,20]," 0;padding:0 ",[0,32],"}\n.",[1],"angle-right:after{border-right:",[0,2]," solid #888;border-top:",[0,2]," solid #888;content:\x22\x22;display:block;float:right;height:",[0,14],";margin-left:",[0,8],";opacity:.7;position:relative;top:",[0,36],";transform:rotate(45deg);width:",[0,14],"}\n.",[1],"tc{text-align:center}\n.",[1],"page{height:100%;min-height:100%;overflow-y:auto}\n.",[1],"page .",[1],"buy-tips{background:#fff0f0;color:#b8605f;font-size:",[0,24],";padding:",[0,20]," ",[0,24],"}\n.",[1],"page .",[1],"buy-tips .",[1],"tips-item:not(:first-child){margin-top:",[0,8],"}\n.",[1],"page .",[1],"buy-tips .",[1],"tips-item{line-height:1.2}\n.",[1],"page .",[1],"buy-tel{align-items:center;background:#fff;color:#888;display:flex;font-size:",[0,30],";height:",[0,88],";line-height:",[0,88],";margin:",[0,20]," 0;padding:0 ",[0,32],"}\n.",[1],"page .",[1],"buy-tel .",[1],"person-tel{color:#000;flex:1;font-size:",[0,30],";height:",[0,88],";margin-left:",[0,44],"}\n.",[1],"page .",[1],"buy-tel .",[1],"passenger-placeholder{color:#b2b2b2}\n.",[1],"page .",[1],"buy-tel .",[1],"clear-person-tel{height:",[0,32],";margin:",[0,28],";width:",[0,32],"}\n.",[1],"page .",[1],"buy-tel .",[1],"phone-btn{align-items:center;background-color:#fff;border-radius:",[0,0],";display:flex;flex-direction:column;height:",[0,40],";justify-content:center;width:",[0,40],"}\n.",[1],"page .",[1],"buy-tel .",[1],"phone-btn::after{border:0}\n.",[1],"page .",[1],"buy-tel .",[1],"phone-btn-image{height:",[0,32],";width:",[0,32],"}\n.",[1],"page .",[1],"buy-terms{color:#888;font-size:",[0,28],";padding:",[0,12]," ",[0,32]," ",[0,120]," 0;text-align:right}\n.",[1],"page .",[1],"buy-terms .",[1],"question-icon{height:",[0,26],";margin-right:",[0,12],";width:",[0,26],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/buy/index.wxss:1:109)",{path:"./train/pages/buy/index.wxss"});
}$gwx97_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_32 || [];
function gz$gwx97_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapPage'])
Z([3,'onTouchMovePage'])
Z([3,'fixed-container'])
Z([[7],[3,'tips']])
Z([3,'tips-container'])
Z([3,'tips-text'])
Z([a,[[7],[3,'tips']]])
Z([3,'toper cal-flex'])
Z([3,'item'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[1,'周日']],[1,'周一']],[1,'周二']],[1,'周三']],[1,'周四']],[1,'周五']],[1,'周六']]])
Z(z[8])
Z([3,'cal-flex-item cal-toper-item'])
Z([a,[[7],[3,'item']]])
Z([a,[3,'cal-month-content '],[[2,'?:'],[[7],[3,'isShowGrabBtn']],[1,'show-grab-btn'],[1,'']]])
Z([a,[3,'padding-top: '],[[7],[3,'paddingTopOfContent']],[3,'px']])
Z([3,'index'])
Z([3,'month'])
Z([[7],[3,'dates']])
Z(z[15])
Z([3,'cal-month'])
Z([3,'cal-month-line'])
Z([[2,'>='],[[2,'+'],[[7],[3,'index']],[[7],[3,'firstMonth']]],[1,12]])
Z([a,[[2,'+'],[[7],[3,'currentYear']],[1,1]]])
Z([a,[[7],[3,'currentYear']]])
Z([a,[3,'年'],[[2,'+'],[[2,'%'],[[2,'+'],[[7],[3,'index']],[[7],[3,'firstMonth']]],[1,12]],[1,1]],[3,'月 ']])
Z([3,'cal-month-days'])
Z([3,'ix'])
Z([3,'it'])
Z([[7],[3,'month']])
Z(z[26])
Z([3,'clickDate'])
Z([a,[3,'cal-date '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'grabDates']],[[6],[[7],[3,'it']],[3,'date']]],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'chosenStart']],[[7],[3,'chosenEnd']]],[[2,'>='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]]],[[2,'<='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenEnd']]]]],[[2,'&&'],[[7],[3,'chosenStart']],[[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]]]],[[2,'&&'],[[7],[3,'date']],[[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'date']]]]],[1,'cal-colored'],[1,'']]])
Z([[6],[[7],[3,'it']],[3,'date']])
Z([[6],[[7],[3,'it']],[3,'price']])
Z([[6],[[7],[3,'it']],[3,'text']])
Z([[6],[[7],[3,'it']],[3,'desc']])
Z([a,[3,'cal-date-top '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'it']],[3,'holidayStyle']],[1,2]],[1,'cal-date-top-holiday'],[1,'']]])
Z([a,[[6],[[7],[3,'it']],[3,'desc']]])
Z([a,[3,'cal-date-day '],[[2,'?:'],[[6],[[7],[3,'it']],[3,'price']],[1,''],[1,'cal-date-notop']],[3,' '],[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'it']],[3,'text']],[3,'length']],[1,3]],[1,'cal-date-day-mini'],[1,'']],[3,' '],[[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'it']],[3,'holidayStyle']],[1,2]],[[2,'&&'],[[6],[[7],[3,'it']],[3,'isWeekend']],[[2,'!=='],[[6],[[7],[3,'it']],[3,'holidayStyle']],[1,1]]]],[1,'cal-date-day-holiday'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'it']],[3,'disabled']],[1,'cal-date-day-disabled'],[1,'']]])
Z([a,[[6],[[7],[3,'it']],[3,'text']]])
Z([[2,'&&'],[[6],[[7],[3,'it']],[3,'date']],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'hotel']]])
Z([3,'cal-date-bottom'])
Z([[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]])
Z([3,'入住'])
Z([[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenEnd']]])
Z([3,'离店'])
Z([[2,'&&'],[[6],[[7],[3,'grabDates']],[[6],[[7],[3,'it']],[3,'date']]],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'train-grabticket']]])
Z(z[41])
Z([3,'可多选'])
Z([[2,'&&'],[[6],[[7],[3,'it']],[3,'date']],[[6],[[7],[3,'it']],[3,'price']]])
Z([a,[3,'cal-date-bottom '],[[2,'?:'],[[6],[[7],[3,'it']],[3,'isLowest']],[1,'cal-date-lowest'],[1,'']]])
Z([a,[3,'￥'],[[6],[[7],[3,'it']],[3,'price']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'train']],[[6],[[7],[3,'it']],[3,'lunarDate']]])
Z(z[41])
Z([a,[[6],[[7],[3,'it']],[3,'lunarDate']]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'options']],[3,'channel']],[1,'hotel']],[[2,'!'],[[2,'&&'],[[2,'==='],[[7],[3,'state']],[1,1]],[[7],[3,'chosenEnd']]]]])
Z([3,'cal-tip'])
Z([a,[3,' 请选择'],[[2,'?:'],[[2,'==='],[[7],[3,'state']],[1,1]],[1,'入住'],[1,'离店']],[3,'日期 ']])
Z([[7],[3,'isShowGrabBtn']])
Z([3,'setGrabDates'])
Z([3,'submit'])
Z([3,'text'])
Z([3,'确定'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_32=true;
var x=['./train/pages/calendar/calendar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_32_1()
var tIS=_mz(z,'view',['bindtap',0,'bindtouchmove',1],[],e,s,gg)
var bKS=_n('view')
_rz(z,bKS,'class',2,e,s,gg)
var oLS=_v()
_(bKS,oLS)
if(_oz(z,3,e,s,gg)){oLS.wxVkey=1
var xMS=_n('view')
_rz(z,xMS,'class',4,e,s,gg)
var oNS=_n('text')
_rz(z,oNS,'class',5,e,s,gg)
var fOS=_oz(z,6,e,s,gg)
_(oNS,fOS)
_(xMS,oNS)
_(oLS,xMS)
}
var cPS=_n('view')
_rz(z,cPS,'class',7,e,s,gg)
var hQS=_v()
_(cPS,hQS)
var oRS=function(oTS,cSS,lUS,gg){
var tWS=_n('view')
_rz(z,tWS,'class',11,oTS,cSS,gg)
var eXS=_oz(z,12,oTS,cSS,gg)
_(tWS,eXS)
_(lUS,tWS)
return lUS
}
hQS.wxXCkey=2
_2z(z,9,oRS,e,s,gg,hQS,'item','index','item')
_(bKS,cPS)
oLS.wxXCkey=1
_(tIS,bKS)
var bYS=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var oZS=_v()
_(bYS,oZS)
var x1S=function(f3S,o2S,c4S,gg){
var o6S=_n('view')
_rz(z,o6S,'class',19,f3S,o2S,gg)
var c7S=_n('view')
_rz(z,c7S,'class',20,f3S,o2S,gg)
var o8S=_v()
_(c7S,o8S)
if(_oz(z,21,f3S,o2S,gg)){o8S.wxVkey=1
var l9S=_n('text')
var a0S=_oz(z,22,f3S,o2S,gg)
_(l9S,a0S)
_(o8S,l9S)
}
else{o8S.wxVkey=2
var tAT=_n('text')
var eBT=_oz(z,23,f3S,o2S,gg)
_(tAT,eBT)
_(o8S,tAT)
}
var bCT=_oz(z,24,f3S,o2S,gg)
_(c7S,bCT)
o8S.wxXCkey=1
_(o6S,c7S)
var oDT=_n('view')
_rz(z,oDT,'class',25,f3S,o2S,gg)
var oFT=_v()
_(oDT,oFT)
var fGT=function(hIT,cHT,oJT,gg){
var oLT=_mz(z,'view',['bindtap',30,'class',1,'data-date',2,'data-price',3,'data-text',4],[],hIT,cHT,gg)
var lMT=_v()
_(oLT,lMT)
if(_oz(z,35,hIT,cHT,gg)){lMT.wxVkey=1
var bQT=_n('view')
_rz(z,bQT,'class',36,hIT,cHT,gg)
var oRT=_oz(z,37,hIT,cHT,gg)
_(bQT,oRT)
_(lMT,bQT)
}
var xST=_n('view')
_rz(z,xST,'class',38,hIT,cHT,gg)
var oTT=_oz(z,39,hIT,cHT,gg)
_(xST,oTT)
_(oLT,xST)
var aNT=_v()
_(oLT,aNT)
if(_oz(z,40,hIT,cHT,gg)){aNT.wxVkey=1
var fUT=_n('view')
_rz(z,fUT,'class',41,hIT,cHT,gg)
var cVT=_v()
_(fUT,cVT)
if(_oz(z,42,hIT,cHT,gg)){cVT.wxVkey=1
var hWT=_n('text')
var oXT=_oz(z,43,hIT,cHT,gg)
_(hWT,oXT)
_(cVT,hWT)
}
else if(_oz(z,44,hIT,cHT,gg)){cVT.wxVkey=2
var cYT=_n('text')
var oZT=_oz(z,45,hIT,cHT,gg)
_(cYT,oZT)
_(cVT,cYT)
}
cVT.wxXCkey=1
_(aNT,fUT)
}
else if(_oz(z,46,hIT,cHT,gg)){aNT.wxVkey=2
var l1T=_n('view')
_rz(z,l1T,'class',47,hIT,cHT,gg)
var a2T=_oz(z,48,hIT,cHT,gg)
_(l1T,a2T)
_(aNT,l1T)
}
var tOT=_v()
_(oLT,tOT)
if(_oz(z,49,hIT,cHT,gg)){tOT.wxVkey=1
var t3T=_n('view')
_rz(z,t3T,'class',50,hIT,cHT,gg)
var e4T=_n('text')
var b5T=_oz(z,51,hIT,cHT,gg)
_(e4T,b5T)
_(t3T,e4T)
_(tOT,t3T)
}
var ePT=_v()
_(oLT,ePT)
if(_oz(z,52,hIT,cHT,gg)){ePT.wxVkey=1
var o6T=_n('view')
_rz(z,o6T,'class',53,hIT,cHT,gg)
var x7T=_n('text')
var o8T=_oz(z,54,hIT,cHT,gg)
_(x7T,o8T)
_(o6T,x7T)
_(ePT,o6T)
}
lMT.wxXCkey=1
aNT.wxXCkey=1
tOT.wxXCkey=1
ePT.wxXCkey=1
_(oJT,oLT)
return oJT
}
oFT.wxXCkey=2
_2z(z,28,fGT,f3S,o2S,gg,oFT,'it','ix','ix')
var xET=_v()
_(oDT,xET)
if(_oz(z,55,f3S,o2S,gg)){xET.wxVkey=1
var f9T=_n('view')
_rz(z,f9T,'class',56,f3S,o2S,gg)
var c0T=_oz(z,57,f3S,o2S,gg)
_(f9T,c0T)
_(xET,f9T)
}
xET.wxXCkey=1
_(o6S,oDT)
_(c4S,o6S)
return c4S
}
oZS.wxXCkey=2
_2z(z,17,x1S,e,s,gg,oZS,'month','index','index')
_(tIS,bYS)
var eJS=_v()
_(tIS,eJS)
if(_oz(z,58,e,s,gg)){eJS.wxVkey=1
var hAU=_mz(z,'view',['bindtap',59,'class',1],[],e,s,gg)
var oBU=_n('view')
_rz(z,oBU,'class',61,e,s,gg)
var cCU=_oz(z,62,e,s,gg)
_(oBU,cCU)
_(hAU,oBU)
_(eJS,hAU)
}
eJS.wxXCkey=1
_(r,tIS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/calendar/calendar.wxml'] = [$gwx97_XC_32, './train/pages/calendar/calendar.wxml'];else __wxAppCode__['train/pages/calendar/calendar.wxml'] = $gwx97_XC_32( './train/pages/calendar/calendar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/calendar/calendar.wxss'] = setCssToHead(["body{background:#f6f6f6;font-size:",[0,30],";padding-bottom:",[0,50],"}\n.",[1],"fixed-container{position:fixed;width:100%;z-index:20}\n.",[1],"tips-container{background:#fffae0;padding:",[0,18]," ",[0,36],"}\n.",[1],"tips-text{color:#c28100;font-size:",[0,22],";line-height:",[0,24],"}\n.",[1],"cal-flex{align-items:center;-webkit-align-items:center;display:flex;display:-webkit-flex;flex-direction:row;-webkit-flex-direction:row;justify-content:space-between;-webkit-justify-content:space-between}\n.",[1],"cal-flex .",[1],"cal-flex-item{flex:1;-webkit-flex:1;overflow:hidden}\n.",[1],"toper{background-color:#fff;color:#666;width:100%}\n.",[1],"cal-toper-item{color:#888;font-size:",[0,30],";height:",[0,60],";line-height:",[0,60],";text-align:center}\n.",[1],"cal-toper-item:first-child,.",[1],"cal-toper-item:last-child{color:#f24e4c}\n.",[1],"current{background-color:#fff;display:none;position:fixed;top:",[0,60],";z-index:10}\n.",[1],"cal-month-content{padding-top:",[0,60],"}\n.",[1],"cal-month{background-color:#fff;border-top:",[0,1]," solid #eee;font-size:0;position:relative}\n.",[1],"cal-month:after{border-top:",[0,1]," solid #eee;bottom:0;content:\x22\x22;height:0;left:0;position:absolute;width:100%}\n.",[1],"cal-month .",[1],"cal-month-line{background-color:#f7f7f7;border-bottom:",[0,1]," solid #eee;font-size:",[0,32],";height:",[0,81],";line-height:",[0,81],";text-align:center;width:100%}\n.",[1],"cal-date,.",[1],"cal-month .",[1],"cal-month-days{overflow:hidden}\n.",[1],"cal-date{box-sizing:border-box;display:inline-block;height:",[0,130],";padding:",[0,8]," 0 0;position:relative;text-align:center;vertical-align:top;width:14.2857%}\n.",[1],"cal-date-day{color:#000;font-size:",[0,30],";height:",[0,42],";line-height:",[0,42],";margin:",[0,38]," 0 ",[0,44],"}\n.",[1],"cal-date-day-holiday{color:#dd3429}\n.",[1],"cal-date-day-mini{font-size:",[0,26],"}\n.",[1],"cal-date-day-disabled{color:rgba(0,0,0,.3)}\n.",[1],"cal-date-bottom,.",[1],"cal-date-top{color:#b2b2b2;font-size:",[0,20],";height:",[0,20],";left:0;line-height:",[0,20],";position:absolute;width:100%}\n.",[1],"cal-date-lowest{color:#f24e4c}\n.",[1],"cal-date-top{color:#da9900;top:",[0,18],"}\n.",[1],"cal-date-top-holiday{color:#dd3429}\n.",[1],"cal-date-bottom{bottom:",[0,18],"}\n.",[1],"cal-colored{background-color:#f24e4c;border:1px solid #fff;border-radius:",[0,4],"}\n.",[1],"cal-colored .",[1],"cal-date-bottom,.",[1],"cal-colored .",[1],"cal-date-day,.",[1],"cal-colored .",[1],"cal-date-top{color:#fff}\n.",[1],"cal-between{opacity:.2}\n.",[1],"cal-tip{background-color:rgba(0,0,0,.5);border-radius:",[0,5],";bottom:",[0,100],";color:#fff;font-size:",[0,24],";left:50%;margin-left:",[0,-90],";padding:",[0,10],";pointer-events:none;position:fixed;text-align:center;width:",[0,180],"}\n.",[1],"show-grab-btn{padding-bottom:",[0,140],"}\n.",[1],"submit{background:#fff;border-top:",[0,1]," solid #e5e5e5;bottom:0;left:0;padding:",[0,20],";position:fixed;right:0}\n.",[1],"text{background-image:linear-gradient(90deg,#ffa82e,#ff8f36);border-radius:4px;color:#fff;font-size:",[0,34],";height:",[0,100],";letter-spacing:.05px;line-height:",[0,100],";text-align:center}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/calendar/calendar.wxss:1:1)",{path:"./train/pages/calendar/calendar.wxss"});
}$gwx97_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_33 || [];
function gz$gwx97_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'needSuggests']])
Z([3,'header'])
Z([3,'search flex'])
Z([3,'search-icon'])
Z([3,'scaleToFill'])
Z([3,'https://p0.meituan.net/travelcube/9162a153e9a801a6929a2f22788660c4399.png'])
Z([3,'handleInputfocus'])
Z([3,'search'])
Z([3,'flex-item search-ipt'])
Z([3,'done'])
Z([[6],[[7],[3,'options']],[3,'placeholder']])
Z([3,'searchInputHolderStyle'])
Z([3,'text'])
Z([[7],[3,'inputValue']])
Z(z[13])
Z([3,'clear'])
Z([3,'close-icon'])
Z(z[4])
Z([3,'https://p1.meituan.net/travelcube/df697c40dfe218771c4ff50cd5a8ddec508.png'])
Z([[7],[3,'showSuggests']])
Z([3,'page suggests'])
Z([3,'city'])
Z([3,'city-body'])
Z([3,'true'])
Z([3,'list'])
Z([[7],[3,'resultcontent']])
Z([3,'index'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'tag']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'childList']],[3,'length']],[1,0]]],[1,'padding-list-content'],[1,'list-content']])
Z([3,'pickSuggest'])
Z([3,'result-item'])
Z([[7],[3,'item']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'tag']],[3,'style']],[3,'fontColor']])
Z([3,'tag'])
Z([a,[3,'background-color: '],z[31]])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'tag']],[3,'text']]])
Z(z[21])
Z([[6],[[7],[3,'item']],[3,'display']])
Z([3,'i'])
Z([[2,'?:'],[[6],[[7],[3,'city']],[3,'highlight']],[1,'highlight display'],[1,'display']])
Z([a,[[6],[[7],[3,'city']],[3,'text']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'childList']],[3,'length']],[1,0]])
Z([3,'result-child-list'])
Z([3,'idx'])
Z([3,'childListItem'])
Z([[6],[[7],[3,'item']],[3,'childList']])
Z(z[42])
Z(z[28])
Z([3,'child-list-item'])
Z([[7],[3,'childListItem']])
Z([3,'icon-zhuanzhe'])
Z([3,'https://p0.meituan.net/travelcube/97cde4615e159afc97e9e3cfea197840281.png'])
Z([[6],[[6],[[7],[3,'childListItem']],[3,'display']],[1,0]])
Z([a,[[6],[[6],[[6],[[7],[3,'childListItem']],[3,'display']],[1,0]],[3,'text']]])
Z([[2,'!'],[[6],[[7],[3,'resultcontent']],[3,'length']]])
Z([3,'unfound'])
Z([3,'抱歉，未找到相关结果，可尝试修改后重试'])
Z([a,[3,'page city '],[[2,'?:'],[[7],[3,'needSuggests']],[1,'needSuggests'],[1,'']]])
Z(z[22])
Z(z[23])
Z([3,'100%'])
Z([3,'400'])
Z([[7],[3,'toView']])
Z([[7],[3,'scrollTop']])
Z(z[23])
Z([[6],[[7],[3,'recentList']],[3,'length']])
Z([3,'city-hot'])
Z([3,'sect-title'])
Z([3,'当前 / 历史'])
Z([3,'city-hot-content'])
Z(z[21])
Z([[7],[3,'recentList']])
Z([3,'id'])
Z([3,'pickCity'])
Z([3,'city-hot-item'])
Z([[6],[[7],[3,'city']],[3,'code']])
Z([[6],[[7],[3,'city']],[3,'id']])
Z([[6],[[7],[3,'city']],[3,'keyword']])
Z([[6],[[7],[3,'city']],[3,'name']])
Z([[6],[[7],[3,'cityTypeEnum']],[3,'history']])
Z([[6],[[7],[3,'city']],[3,'isLocal']])
Z([3,'local-icon'])
Z([3,'scallToFill'])
Z([3,'https://p0.meituan.net/travelcube/6f7ab9f95400406ed07bdacbeaccbb7f391.png'])
Z([a,[3,' '],[[6],[[7],[3,'city']],[3,'name']],[3,' ']])
Z([[6],[[7],[3,'historyList']],[3,'length']])
Z(z[65])
Z(z[66])
Z([3,'历史查询'])
Z(z[68])
Z([3,'_index'])
Z([3,'route'])
Z([[7],[3,'historyList']])
Z(z[89])
Z([3,'pickRoute'])
Z([3,'city-hot-item city-route'])
Z([[7],[3,'route']])
Z([a,z[83][1],[[6],[[6],[[7],[3,'route']],[3,'from']],[3,'name']],[3,'-'],[[6],[[6],[[7],[3,'route']],[3,'to']],[3,'name']],z[83][1]])
Z(z[65])
Z(z[66])
Z([3,'热门城市'])
Z(z[68])
Z(z[21])
Z([[7],[3,'hotList']])
Z(z[71])
Z(z[72])
Z(z[73])
Z(z[74])
Z(z[75])
Z(z[77])
Z([[6],[[7],[3,'cityTypeEnum']],[3,'hot']])
Z([a,z[83][1],z[83][2],z[83][1]])
Z([3,'cityGroup'])
Z([[7],[3,'cityList']])
Z([3,'group'])
Z([[6],[[7],[3,'cityGroup']],[3,'group']])
Z([3,'list-title'])
Z([a,z[83][1],[[6],[[7],[3,'cityGroup']],[3,'group']],z[83][1]])
Z(z[21])
Z([[6],[[7],[3,'cityGroup']],[3,'values']])
Z(z[71])
Z(z[72])
Z([3,'list-content'])
Z(z[74])
Z(z[75])
Z(z[77])
Z([[6],[[7],[3,'cityTypeEnum']],[3,'other']])
Z([a,z[83][1],z[83][2],z[83][1]])
Z([3,'side-bar'])
Z([3,'side-bar-inner'])
Z([3,'letter'])
Z([[7],[3,'cityKeys']])
Z([3,'this'])
Z([3,'scrollToMe'])
Z(z[129])
Z([[7],[3,'letter']])
Z([a,z[83][1],[[7],[3,'letter']],z[83][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_33=true;
var x=['./train/pages/city/city.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_33_1()
var lEU=_v()
_(r,lEU)
if(_oz(z,0,e,s,gg)){lEU.wxVkey=1
var tGU=_n('view')
_rz(z,tGU,'class',1,e,s,gg)
var eHU=_n('view')
_rz(z,eHU,'class',2,e,s,gg)
var oJU=_n('view')
_rz(z,oJU,'class',3,e,s,gg)
var xKU=_mz(z,'image',['mode',4,'src',1],[],e,s,gg)
_(oJU,xKU)
_(eHU,oJU)
var oLU=_mz(z,'input',['bindfocus',6,'bindinput',1,'class',2,'confirmType',3,'placeholder',4,'placeholderStyle',5,'type',6,'value',7],[],e,s,gg)
_(eHU,oLU)
var bIU=_v()
_(eHU,bIU)
if(_oz(z,14,e,s,gg)){bIU.wxVkey=1
var fMU=_mz(z,'view',['catchtap',15,'class',1],[],e,s,gg)
var cNU=_mz(z,'image',['mode',17,'src',1],[],e,s,gg)
_(fMU,cNU)
_(bIU,fMU)
}
bIU.wxXCkey=1
bIU.wxXCkey=3
_(tGU,eHU)
_(lEU,tGU)
}
var aFU=_v()
_(r,aFU)
if(_oz(z,19,e,s,gg)){aFU.wxVkey=1
var hOU=_n('view')
_rz(z,hOU,'class',20,e,s,gg)
var cQU=_n('view')
_rz(z,cQU,'class',21,e,s,gg)
var oRU=_mz(z,'scroll-view',['class',22,'scrollY',1],[],e,s,gg)
var lSU=_n('view')
_rz(z,lSU,'class',24,e,s,gg)
var aTU=_v()
_(lSU,aTU)
var tUU=function(bWU,eVU,oXU,gg){
var oZU=_n('view')
_rz(z,oZU,'class',27,bWU,eVU,gg)
var c2U=_mz(z,'view',['catchtap',28,'class',1,'data-city',2],[],bWU,eVU,gg)
var h3U=_v()
_(c2U,h3U)
if(_oz(z,31,bWU,eVU,gg)){h3U.wxVkey=1
var o4U=_mz(z,'view',['class',32,'style',1],[],bWU,eVU,gg)
var c5U=_oz(z,34,bWU,eVU,gg)
_(o4U,c5U)
_(h3U,o4U)
}
var o6U=_v()
_(c2U,o6U)
var l7U=function(t9U,a8U,e0U,gg){
var oBV=_n('text')
_rz(z,oBV,'class',38,t9U,a8U,gg)
var xCV=_oz(z,39,t9U,a8U,gg)
_(oBV,xCV)
_(e0U,oBV)
return e0U
}
o6U.wxXCkey=2
_2z(z,36,l7U,bWU,eVU,gg,o6U,'city','index','i')
h3U.wxXCkey=1
_(oZU,c2U)
var f1U=_v()
_(oZU,f1U)
if(_oz(z,40,bWU,eVU,gg)){f1U.wxVkey=1
var oDV=_n('view')
_rz(z,oDV,'class',41,bWU,eVU,gg)
var fEV=_v()
_(oDV,fEV)
var cFV=function(oHV,hGV,cIV,gg){
var lKV=_mz(z,'view',['catchtap',46,'class',1,'data-city',2],[],oHV,hGV,gg)
var tMV=_mz(z,'image',['class',49,'src',1],[],oHV,hGV,gg)
_(lKV,tMV)
var aLV=_v()
_(lKV,aLV)
if(_oz(z,51,oHV,hGV,gg)){aLV.wxVkey=1
var eNV=_n('text')
var bOV=_oz(z,52,oHV,hGV,gg)
_(eNV,bOV)
_(aLV,eNV)
}
aLV.wxXCkey=1
_(cIV,lKV)
return cIV
}
fEV.wxXCkey=4
_2z(z,44,cFV,bWU,eVU,gg,fEV,'childListItem','idx','idx')
_(f1U,oDV)
}
f1U.wxXCkey=1
f1U.wxXCkey=3
_(oXU,oZU)
return oXU
}
aTU.wxXCkey=4
_2z(z,25,tUU,e,s,gg,aTU,'item','index','index')
_(oRU,lSU)
_(cQU,oRU)
_(hOU,cQU)
var oPU=_v()
_(hOU,oPU)
if(_oz(z,53,e,s,gg)){oPU.wxVkey=1
var oPV=_n('view')
_rz(z,oPV,'class',54,e,s,gg)
var xQV=_oz(z,55,e,s,gg)
_(oPV,xQV)
_(oPU,oPV)
}
oPU.wxXCkey=1
_(aFU,hOU)
}
var oRV=_n('view')
_rz(z,oRV,'class',56,e,s,gg)
var fSV=_mz(z,'scroll-view',['class',57,'enableBackToTop',1,'height',2,'lowerThreshold',3,'scrollIntoView',4,'scrollTop',5,'scrollY',6],[],e,s,gg)
var cTV=_v()
_(fSV,cTV)
if(_oz(z,64,e,s,gg)){cTV.wxVkey=1
var oVV=_n('view')
_rz(z,oVV,'class',65,e,s,gg)
var cWV=_n('view')
_rz(z,cWV,'class',66,e,s,gg)
var oXV=_oz(z,67,e,s,gg)
_(cWV,oXV)
_(oVV,cWV)
var lYV=_n('view')
_rz(z,lYV,'class',68,e,s,gg)
var aZV=_v()
_(lYV,aZV)
var t1V=function(b3V,e2V,o4V,gg){
var o6V=_mz(z,'view',['catchtap',72,'class',1,'data-code',2,'data-id',3,'data-keyword',4,'data-name',5,'data-type',6],[],b3V,e2V,gg)
var f7V=_v()
_(o6V,f7V)
if(_oz(z,79,b3V,e2V,gg)){f7V.wxVkey=1
var c8V=_mz(z,'image',['class',80,'model',1,'src',2],[],b3V,e2V,gg)
_(f7V,c8V)
}
var h9V=_oz(z,83,b3V,e2V,gg)
_(o6V,h9V)
f7V.wxXCkey=1
f7V.wxXCkey=3
_(o4V,o6V)
return o4V
}
aZV.wxXCkey=4
_2z(z,70,t1V,e,s,gg,aZV,'city','index','id')
_(oVV,lYV)
_(cTV,oVV)
}
var hUV=_v()
_(fSV,hUV)
if(_oz(z,84,e,s,gg)){hUV.wxVkey=1
var o0V=_n('view')
_rz(z,o0V,'class',85,e,s,gg)
var cAW=_n('view')
_rz(z,cAW,'class',86,e,s,gg)
var oBW=_oz(z,87,e,s,gg)
_(cAW,oBW)
_(o0V,cAW)
var lCW=_n('view')
_rz(z,lCW,'class',88,e,s,gg)
var aDW=_v()
_(lCW,aDW)
var tEW=function(bGW,eFW,oHW,gg){
var oJW=_mz(z,'view',['catchtap',93,'class',1,'data-route',2],[],bGW,eFW,gg)
var fKW=_oz(z,96,bGW,eFW,gg)
_(oJW,fKW)
_(oHW,oJW)
return oHW
}
aDW.wxXCkey=2
_2z(z,91,tEW,e,s,gg,aDW,'route','_index','_index')
_(o0V,lCW)
_(hUV,o0V)
}
var cLW=_n('view')
_rz(z,cLW,'class',97,e,s,gg)
var hMW=_n('view')
_rz(z,hMW,'class',98,e,s,gg)
var oNW=_oz(z,99,e,s,gg)
_(hMW,oNW)
_(cLW,hMW)
var cOW=_n('view')
_rz(z,cOW,'class',100,e,s,gg)
var oPW=_v()
_(cOW,oPW)
var lQW=function(tSW,aRW,eTW,gg){
var oVW=_mz(z,'view',['catchtap',104,'class',1,'data-code',2,'data-id',3,'data-name',4,'data-type',5],[],tSW,aRW,gg)
var xWW=_oz(z,110,tSW,aRW,gg)
_(oVW,xWW)
_(eTW,oVW)
return eTW
}
oPW.wxXCkey=2
_2z(z,102,lQW,e,s,gg,oPW,'city','index','id')
_(cLW,cOW)
_(fSV,cLW)
var oXW=_v()
_(fSV,oXW)
var fYW=function(h1W,cZW,o2W,gg){
var o4W=_n('view')
_rz(z,o4W,'id',114,h1W,cZW,gg)
var l5W=_n('view')
_rz(z,l5W,'class',115,h1W,cZW,gg)
var a6W=_oz(z,116,h1W,cZW,gg)
_(l5W,a6W)
_(o4W,l5W)
var t7W=_v()
_(o4W,t7W)
var e8W=function(o0W,b9W,xAX,gg){
var fCX=_mz(z,'view',['catchtap',120,'class',1,'data-code',2,'data-id',3,'data-name',4,'data-type',5],[],o0W,b9W,gg)
var cDX=_oz(z,126,o0W,b9W,gg)
_(fCX,cDX)
_(xAX,fCX)
return xAX
}
t7W.wxXCkey=2
_2z(z,118,e8W,h1W,cZW,gg,t7W,'city','index','id')
_(o2W,o4W)
return o2W
}
oXW.wxXCkey=2
_2z(z,112,fYW,e,s,gg,oXW,'cityGroup','index','group')
cTV.wxXCkey=1
cTV.wxXCkey=3
hUV.wxXCkey=1
_(oRV,fSV)
var hEX=_n('view')
_rz(z,hEX,'class',127,e,s,gg)
var oFX=_n('view')
_rz(z,oFX,'class',128,e,s,gg)
var cGX=_v()
_(oFX,cGX)
var oHX=function(aJX,lIX,tKX,gg){
var bMX=_mz(z,'view',['catchtap',132,'class',1,'data-group',2],[],aJX,lIX,gg)
var oNX=_oz(z,135,aJX,lIX,gg)
_(bMX,oNX)
_(tKX,bMX)
return tKX
}
cGX.wxXCkey=2
_2z(z,130,oHX,e,s,gg,cGX,'letter','index','this')
_(hEX,oFX)
_(oRV,hEX)
_(r,oRV)
lEU.wxXCkey=1
lEU.wxXCkey=3
aFU.wxXCkey=1
aFU.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/city/city.wxml'] = [$gwx97_XC_33, './train/pages/city/city.wxml'];else __wxAppCode__['train/pages/city/city.wxml'] = $gwx97_XC_33( './train/pages/city/city.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/city/city.wxss'] = setCssToHead([".",[1],"flex{align-items:center;-webkit-align-items:center;display:flex;display:-webkit-flex;flex-direction:row;-webkit-flex-direction:row;justify-content:space-between;-webkit-justify-content:space-between}\n.",[1],"flex .",[1],"flex-item{flex:1;-webkit-flex:1;overflow:hidden}\n.",[1],"flex-start{align-items:flex-start;-webkit-align-items:flex-start}\n.",[1],"elipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%}\n.",[1],"loadmore{color:#999;font-size:",[0,26],";padding:",[0,20],";text-align:center}\n.",[1],"loadmore .",[1],"loading-dot{animation-duration:1.4s;animation-fill-mode:both;animation-iteration-count:infinite;animation-name:blink;padding-left:",[0,6],"}\n.",[1],"loadmore .",[1],"loading-dot:nth-child(2){animation-delay:.2s}\n.",[1],"loadmore .",[1],"loading-dot:nth-child(3){animation-delay:.4s}\n@keyframes blink{0%{opacity:.2}\n20%{opacity:1}\n100%{opacity:.2}\n}body{background-color:#f4f4f4;box-sizing:border-box;height:100%}\n.",[1],"page{bottom:0;left:0;position:absolute;top:0;width:100%}\n.",[1],"page.",[1],"needSuggests{top:",[0,85],"}\n.",[1],"header{background:#fff;box-sizing:border-box;font-size:",[0,20],";padding:",[0,15]," ",[0,30],";position:relative;z-index:3}\n.",[1],"header .",[1],"search{background:#f4f4f4;border-radius:",[0,4],";border-radius:",[0,30],";box-sizing:border-box;color:#000;font-size:",[0,28],";height:",[0,60],";padding:0 ",[0,10],"}\n.",[1],"header .",[1],"search .",[1],"search-icon{background-size:cover;display:inline-block;height:",[0,26],";margin:0 ",[0,10]," 0 ",[0,5],";padding-bottom:",[0,4],";width:",[0,26],"}\n.",[1],"header .",[1],"search .",[1],"search-icon .",[1],"search-ipt{color:#000}\n.",[1],"header .",[1],"search .",[1],"search-icon .",[1],"search-ipt-holder{color:#b2b2b2}\n.",[1],"header .",[1],"search .",[1],"close-icon{display:flex;height:",[0,26],";margin:0 ",[0,10]," 0 ",[0,5],";width:",[0,26],"}\n.",[1],"header .",[1],"search wx-image{height:100%;overflow:hidden;width:100%}\n.",[1],"header .",[1],"searchbtn{border:",[0,1]," solid #ddd8ce;border-radius:",[0,6],";box-sizing:border-box;color:#666;font-size:",[0,26],";height:",[0,56],";line-height:",[0,56],";margin-left:",[0,20],";padding:0 ",[0,10],";position:absolute;right:",[0,20],";text-align:center;top:",[0,14],";width:",[0,100],"}\n.",[1],"header .",[1],"searchbtn:active{background:#06c1ae;border-color:#06c1ae;color:#fff}\n::-webkit-scrollbar{display:none}\n.",[1],"list-title,.",[1],"sect-title{color:#888;font-size:",[0,24],";line-height:",[0,34],";margin:",[0,20]," ",[0,30]," ",[0,15],"}\n.",[1],"city-content{border-bottom:",[0,1]," solid #e6e6e6;box-sizing:border-box;font-size:",[0,30],";height:",[0,90],";line-height:",[0,70],";padding:",[0,10]," ",[0,20]," ",[0,10]," ",[0,30],";position:relative}\n.",[1],"city-active,.",[1],"city-content:active{background-color:#f5f5f5}\n.",[1],"city{color:#333;height:calc(100% - ",[0,90],");max-height:100%;overflow:hidden;position:fixed;width:100%;z-index:1}\n.",[1],"city wx-scroll-view{height:100%}\n.",[1],"city-body #Z{padding-bottom:",[0,90],"}\n.",[1],"city .",[1],"city-body,.",[1],"city .",[1],"city-search-result{height:100%;overflow-y:scroll;position:relative;width:100%}\n.",[1],"city .",[1],"city-hot .",[1],"city-hot-content{margin-bottom:",[0,-10],"}\n.",[1],"city .",[1],"city-hot .",[1],"city-hot-content .",[1],"local-icon{display:inline-block;height:",[0,28],";vertical-align:",[0,-2],";width:",[0,28],"}\n.",[1],"city .",[1],"city-hot .",[1],"city-hot-item{background-color:#fff;border:",[0,1]," solid #e6e6e6;border-radius:",[0,4],";box-sizing:border-box;display:inline-block;font-size:",[0,28],";height:",[0,70],";line-height:",[0,70],";margin:0 0 ",[0,8]," 3%;padding:0;text-align:center;width:27%}\n.",[1],"city .",[1],"city-hot .",[1],"city-route{width:42%}\n.",[1],"city .",[1],"city-hot .",[1],"city-hot-item:active{background-color:#f5f5f5}\n.",[1],"city .",[1],"city-hot .",[1],"city-hot-item:before{border-radius:",[0,10],"}\n.",[1],"city .",[1],"list-title + .",[1],"list-content{border-top:",[0,1]," solid #e6e6e6}\n.",[1],"city .",[1],"list-content{background:#fff;border-bottom:",[0,1]," solid #e6e6e6;font-size:",[0,32],";line-height:",[0,90],";min-height:",[0,90],";padding-left:",[0,20],"}\n.",[1],"suggests .",[1],"city .",[1],"flight-list-content,.",[1],"suggests .",[1],"city .",[1],"list-content{background:#fff;border-bottom:none;font-size:",[0,32],";line-height:",[0,90],";min-height:",[0,90],";padding-left:",[0,20],"}\n.",[1],"suggests .",[1],"flight-list-content:not(:first-child){border-top:",[0,1]," solid #e6e6e6}\n.",[1],"suggests .",[1],"city .",[1],"padding-list-content{background:#fff;border-bottom:none;font-size:",[0,32],";line-height:",[0,90],";min-height:",[0,90],";padding-left:",[0,124],"}\n.",[1],"suggests .",[1],"city .",[1],"padding-list-content .",[1],"result-item{border-top:",[0,1]," solid #e6e6e6}\n.",[1],"suggests .",[1],"city .",[1],"padding-list-content .",[1],"result-item:active{background-color:#f5f5f5}\n.",[1],"result-item + .",[1],"result-child-list{border-top:",[0,1]," solid #e6e6e6}\n.",[1],"city .",[1],"list-content .",[1],"result-item{align-items:center;display:flex;justify-content:flex-start}\n.",[1],"city .",[1],"list-content:not(:first-child) .",[1],"result-item{border-top:",[0,1]," solid #e6e6e6}\n.",[1],"city .",[1],"list-content .",[1],"result-item .",[1],"tag{align-items:center;border-radius:",[0,200],";color:#fff;display:flex;flex:0 0 ",[0,84],";font-family:PingFangSC-Regular;font-size:",[0,20],";height:",[0,34],";justify-content:center;letter-spacing:0;margin-right:",[0,20],"}\n.",[1],"icon-zhuanzhe{color:#a0abba;font-size:",[0,12],";left:",[0,-40],";opacity:.5;position:absolute}\n.",[1],"city .",[1],"list-content .",[1],"result-child-list{padding-left:",[0,104],"}\n.",[1],"city .",[1],"list-content .",[1],"child-list-item{align-items:center;display:flex;flex-direction:row;position:relative}\n.",[1],"city .",[1],"list-content .",[1],"child-list-item:active,.",[1],"city .",[1],"list-content .",[1],"result-item:active{background-color:#f5f5f5}\n.",[1],"city .",[1],"list-content .",[1],"result-child-list .",[1],"child-list-item{border-top:",[0,1]," solid #e6e6e6}\n.",[1],"city .",[1],"list-content .",[1],"result-child-list .",[1],"child-list-item:first-child{border-top:none}\n.",[1],"highlight{color:#3296fa}\n.",[1],"city.",[1],"needSuggests .",[1],"list-content:active,.",[1],"city.",[1],"needSuggests .",[1],"padding-list-content:active{background-color:#f5f5f5}\n.",[1],"unfound{background:#fff;color:#333;font-size:",[0,28],";height:",[0,90],";line-height:",[0,90],";padding:0 ",[0,20],";text-align:center;top:",[0,85],";width:100%;z-index:1}\n.",[1],"side-bar,.",[1],"unfound{overflow:hidden;position:fixed}\n.",[1],"side-bar{box-sizing:border-box;font-size:0;max-height:85%;padding:",[0,18],";right:0;text-align:right;top:15%;width:",[0,74],";z-index:100}\n.",[1],"side-bar .",[1],"side-bar-inner{box-sizing:border-box;display:block;max-height:100%;width:100%}\n.",[1],"side-bar .",[1],"side-bar-inner .",[1],"letter{color:#f24e4c;display:block;font-size:",[0,24],";height:",[0,36],";line-height:",[0,36],";text-align:center;width:100%}\n.",[1],"side-bar .",[1],"side-bar-inner .",[1],"letter:active{background:#f5f5f5}\n.",[1],"suggests{background:#fff;top:",[0,90],";z-index:2}\n.",[1],"list{border-bottom:",[0,1]," solid #e6e6e6}\n.",[1],"icon-zhuanzhe{height:",[0,24],";width:",[0,24],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/city/city.wxss:1:2433)",{path:"./train/pages/city/city.wxss"});
}$gwx97_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_34 || [];
function gz$gwx97_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fos-activity-desc-container'])
Z([3,'fos-activity-desc-header'])
Z([3,'活动说明'])
Z([[7],[3,'descriptions']])
Z([3,'index'])
Z([3,'fos-activity-desc-title'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'idx'])
Z([3,'p'])
Z([[6],[[7],[3,'item']],[3,'ps']])
Z(z[7])
Z([3,'fos-activity-desc-paragragh'])
Z([a,[[7],[3,'p']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_34=true;
var x=['./train/pages/free-order-sharing/components/activity-description/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_34_1()
var oPX=_n('view')
_rz(z,oPX,'class',0,e,s,gg)
var fQX=_n('view')
_rz(z,fQX,'class',1,e,s,gg)
var cRX=_oz(z,2,e,s,gg)
_(fQX,cRX)
_(oPX,fQX)
var hSX=_v()
_(oPX,hSX)
var oTX=function(oVX,cUX,lWX,gg){
var tYX=_n('view')
_rz(z,tYX,'class',5,oVX,cUX,gg)
var eZX=_oz(z,6,oVX,cUX,gg)
_(tYX,eZX)
_(lWX,tYX)
var b1X=_v()
_(lWX,b1X)
var o2X=function(o4X,x3X,f5X,gg){
var h7X=_n('view')
_rz(z,h7X,'class',11,o4X,x3X,gg)
var o8X=_oz(z,12,o4X,x3X,gg)
_(h7X,o8X)
_(f5X,h7X)
return f5X
}
b1X.wxXCkey=2
_2z(z,9,o2X,oVX,cUX,gg,b1X,'p','idx','idx')
return lWX
}
hSX.wxXCkey=2
_2z(z,3,oTX,e,s,gg,hSX,'item','index','index')
_(r,oPX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/free-order-sharing/components/activity-description/index.wxml'] = [$gwx97_XC_34, './train/pages/free-order-sharing/components/activity-description/index.wxml'];else __wxAppCode__['train/pages/free-order-sharing/components/activity-description/index.wxml'] = $gwx97_XC_34( './train/pages/free-order-sharing/components/activity-description/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/free-order-sharing/components/activity-description/index.wxss'] = setCssToHead([".",[1],"fos-activity-desc-container{background:#fff;border-radius:",[0,26],";box-sizing:border-box;margin-top:",[0,18],";padding:",[0,24]," ",[0,30]," ",[0,36],";width:100%}\n.",[1],"fos-activity-desc-header{color:rgba(0,0,0,.84);font-size:",[0,30],";font-weight:600;line-height:",[0,42],"}\n.",[1],"fos-activity-desc-title{color:rgba(0,0,0,.6);font-size:",[0,24],";line-height:",[0,42],";margin-top:",[0,24],"}\n.",[1],"fos-activity-desc-paragragh{color:rgba(0,0,0,.84);font-size:",[0,24],";line-height:",[0,42],";margin-top:",[0,6],"}\n",],undefined,{path:"./train/pages/free-order-sharing/components/activity-description/index.wxss"});
}$gwx97_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_35 || [];
function gz$gwx97_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'container '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'||'],[[7],[3,'isInvitee']],[[2,'>'],[[7],[3,'currentInviteeNum']],[1,0]]],[[2,'<'],[[7],[3,'lotteryTime']],[[7],[3,'currentTime']]]],[[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]]],[1,'has-invitee'],[1,'']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'FREE_ORDER']]],[[2,'!'],[[7],[3,'welfareInfo']]]])
Z([3,'free-order-seal'])
Z([3,'title'])
Z([[7],[3,'networkErrorMessage']])
Z([a,[[7],[3,'networkErrorMessage']]])
Z([[7],[3,'isInvitee']])
Z([[7],[3,'welfareInfo']])
Z([3,'已帮好友助力成功'])
Z([[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'PROCESSING']]])
Z([3,'助力成功，惊喜奖励等着您'])
Z([[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]])
Z([3,'本期奖池已锁定'])
Z([[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'MAX_HELP']]])
Z([3,'今日助力已达最大次数'])
Z([[2,'||'],[[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'COMPLETE']]],[[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'EXPIRED']]]])
Z([[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'FREE_ORDER']]])
Z([3,' 您的好友已享'])
Z([3,'color: rgba(221,50,57,1); margin: 0 6rpx;'])
Z([a,[3,'¥'],[[7],[3,'freeAmount']]])
Z([3,'的免单 '])
Z([[2,'||'],[[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'COUPON']]],[[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'SPEED_UP_PACK']]]])
Z([[2,'>'],[[7],[3,'initiatorDrawMultiple']],[1,2]])
Z([3,' 您的好友获得了'])
Z(z[18])
Z([a,[[7],[3,'initiatorDrawMultiple']]])
Z([3,'倍免单率 '])
Z([3,' 您的好友获得了免单抽奖资格 '])
Z([3,' 您也可以赢取免单资格 '])
Z(z[11])
Z(z[12])
Z([[2,'>'],[[7],[3,'lotteryTime']],[[7],[3,'currentTime']]])
Z([[2,'>'],[[7],[3,'maxInviteeNum']],[[7],[3,'currentInviteeNum']]])
Z([[7],[3,'activityPayed']])
Z([3,' 再邀请 '])
Z([3,'red'])
Z([a,[[6],[[7],[3,'initiatorNextLevel']],[3,'deltaGiveUserNum']]])
Z([a,[3,' 人免单率翻'],[[6],[[7],[3,'initiatorNextLevel']],[3,'drawMultiple']],[3,'倍 ']])
Z([a,[3,' 再邀请'],z[36][1],[3,'人获得抽奖资格，免单率翻倍 ']])
Z(z[33])
Z([a,[3,' 真棒！当前免单中奖率已翻'],z[25][1],z[37][3]])
Z([3,' 真棒！已进入奖池，免单率翻倍～ '])
Z(z[16])
Z([3,'color: rgba(221,50,57,1)'])
Z([3,'恭喜您获得免单'])
Z([[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'COUPON']]])
Z(z[43])
Z([a,[3,'恭喜您获得'],[[6],[[7],[3,'welfareInfo']],[3,'awardName']]])
Z([[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'SPEED_UP_PACK']]])
Z(z[43])
Z([a,z[47][1],z[47][2]])
Z([3,'活动已过期'])
Z([[2,'!'],[[7],[3,'networkErrorMessage']]])
Z([3,'subtitle'])
Z([[7],[3,'isAbleToShowCountdown']])
Z([a,[[2,'?:'],[[2,'&&'],[[2,'>'],[[7],[3,'lotteryTime']],[[7],[3,'currentTime']]],[[2,'!=='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]]],[1,'助力倒计时'],[1,'助力时间已过']]])
Z([a,[3,'time-countdown '],[[2,'?:'],[[2,'&&'],[[2,'>'],[[7],[3,'lotteryTime']],[[7],[3,'currentTime']]],[[2,'!=='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]]],[1,''],[1,'end']]])
Z([3,'item'])
Z([a,[[6],[[7],[3,'countdownTime']],[3,'hh']]])
Z([3,'colon'])
Z([3,':'])
Z(z[57])
Z([a,[[6],[[7],[3,'countdownTime']],[3,'mm']]])
Z(z[59])
Z(z[60])
Z(z[57])
Z([a,[[6],[[7],[3,'countdownTime']],[3,'ss']]])
Z([a,[[7],[3,'subtitle']]])
Z(z[7])
Z([3,'reward'])
Z([3,'reward-left'])
Z([[2,'==='],[[6],[[7],[3,'welfareInfo']],[3,'userAwardTypeCode']],[[6],[[7],[3,'USER_AWARD_TYPE']],[3,'NEW_CUSTOMER']]])
Z([3,'reward-tag'])
Z([3,'新客专享'])
Z([3,'num'])
Z([a,[[6],[[7],[3,'welfareInfo']],[3,'awardValue']]])
Z([a,[[2,'?:'],[[2,'||'],[[2,'&&'],[[7],[3,'isInvitee']],[[2,'==='],[[6],[[7],[3,'welfareInfo']],[3,'activityAwardTypeCode']],[[6],[[7],[3,'ACTIVITY_AWARD_TYPE']],[3,'COUPON']]]],[[2,'&&'],[[2,'!'],[[7],[3,'isInvitee']]],[[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'COUPON']]]]],[1,'元'],[1,'个']]])
Z([3,'fos--reward-divider'])
Z([3,'reward-right'])
Z([3,'reward-info'])
Z([3,'reward-name'])
Z([a,z[47][2]])
Z([[6],[[7],[3,'welfareInfo']],[3,'expireTimeMD']])
Z([3,'reward-expiration'])
Z([a,[3,' 有效期至：'],[[6],[[7],[3,'welfareInfo']],[3,'expireTimeMD']],[3,' ']])
Z([3,'reward-complete'])
Z([3,'已完成'])
Z([3,'fos--user-list'])
Z([[7],[3,'formattedUserList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'avatarUrl']])
Z([3,'fos--user-list-item complete'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'__isInvitee']]],[[6],[[7],[3,'item']],[3,'levelDesc']]])
Z([3,'fos--user-list-item-tip'])
Z([3,'text'])
Z([a,[[6],[[7],[3,'item']],[3,'levelDesc']]])
Z([3,'avatar'])
Z([a,[3,'background-image: url(\x27'],z[90],[3,'\x27)']])
Z([[6],[[7],[3,'item']],[3,'__isInvitee']])
Z([3,'check'])
Z([3,'initiator'])
Z([3,'发起者'])
Z([3,'nickname'])
Z([a,[[6],[[7],[3,'item']],[3,'nickname']]])
Z([3,'fos--user-list-item'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isInvitee']]],[[6],[[7],[3,'item']],[3,'levelDesc']]])
Z(z[93])
Z(z[94])
Z([a,z[95][1]])
Z(z[96])
Z(z[102])
Z([3,'待助力'])
Z(z[6])
Z(z[4])
Z([3,'handleHelpAgain'])
Z([3,'fos--mt-style-button'])
Z([3,'再次助力'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'welfareInfo']]],[[2,'!=='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'MAX_HELP']]]])
Z([3,'handleInviteeReceiveAward'])
Z(z[115])
Z([a,z[84][3],[[2,'?:'],[[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'PROCESSING']]],[1,'立即领取奖励'],[1,'领取我的专属奖励']],z[84][3]])
Z([[2,'||'],[[2,'||'],[[7],[3,'welfareInfo']],[[2,'!=='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]]],[[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'FREE_ORDER']]]])
Z([3,'handleGoToBuyTicket'])
Z(z[115])
Z([3,'launchApp'])
Z([3,' 去订火车票，我也要抽免单 '])
Z(z[16])
Z([3,'handleSharePoster'])
Z(z[115])
Z([3,'生成海报炫耀一下'])
Z([3,'handleGoToBuyReturn'])
Z(z[115])
Z(z[124])
Z([3,'再订一张火车票'])
Z(z[21])
Z(z[130])
Z(z[115])
Z(z[124])
Z(z[133])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[7],[3,'currentInviteeNum']],[1,0]],[[2,'!=='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]]],[[2,'>'],[[7],[3,'lotteryTime']],[[7],[3,'currentTime']]]])
Z([3,'handleShareButtonClick'])
Z([3,'fos--mt-style-button continue'])
Z([3,'share'])
Z([a,z[84][3],[[2,'?:'],[[7],[3,'activityPayed']],[1,'猛戳分享，提高免单率'],[1,'继续邀请好友助力']],z[84][3]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'welfareInfo']],[[6],[[7],[3,'welfareInfo']],[3,'couponRuleList']]],[[6],[[6],[[7],[3,'welfareInfo']],[3,'couponRuleList']],[3,'length']]])
Z([[7],[3,'isShowWelfareDescModal']])
Z([3,'使用规则'])
Z([3,'welfare-desc'])
Z([[6],[[7],[3,'welfareInfo']],[3,'couponRuleList']])
Z(z[89])
Z([3,'p'])
Z([a,[[7],[3,'item']]])
Z([3,'hideWelfareDescModal'])
Z(z[115])
Z([3,'我知道了'])
Z([3,'posterCanvas'])
Z(z[155])
Z([3,'2d'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_35=true;
var x=['./train/pages/free-order-sharing/components/operation-area/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_35_1()
var o0X=_n('view')
_rz(z,o0X,'class',0,e,s,gg)
var lAY=_v()
_(o0X,lAY)
if(_oz(z,1,e,s,gg)){lAY.wxVkey=1
var oFY=_n('view')
_rz(z,oFY,'class',2,e,s,gg)
_(lAY,oFY)
}
var xGY=_n('view')
_rz(z,xGY,'class',3,e,s,gg)
var oHY=_v()
_(xGY,oHY)
if(_oz(z,4,e,s,gg)){oHY.wxVkey=1
var fIY=_oz(z,5,e,s,gg)
_(oHY,fIY)
}
else if(_oz(z,6,e,s,gg)){oHY.wxVkey=2
var cJY=_v()
_(oHY,cJY)
if(_oz(z,7,e,s,gg)){cJY.wxVkey=1
var hKY=_oz(z,8,e,s,gg)
_(cJY,hKY)
}
else if(_oz(z,9,e,s,gg)){cJY.wxVkey=2
var oLY=_oz(z,10,e,s,gg)
_(cJY,oLY)
}
else if(_oz(z,11,e,s,gg)){cJY.wxVkey=3
var cMY=_oz(z,12,e,s,gg)
_(cJY,cMY)
}
else if(_oz(z,13,e,s,gg)){cJY.wxVkey=4
var oNY=_oz(z,14,e,s,gg)
_(cJY,oNY)
}
else if(_oz(z,15,e,s,gg)){cJY.wxVkey=5
var lOY=_v()
_(cJY,lOY)
if(_oz(z,16,e,s,gg)){lOY.wxVkey=1
var aPY=_oz(z,17,e,s,gg)
_(lOY,aPY)
var tQY=_n('text')
_rz(z,tQY,'style',18,e,s,gg)
var eRY=_oz(z,19,e,s,gg)
_(tQY,eRY)
_(lOY,tQY)
var bSY=_oz(z,20,e,s,gg)
_(lOY,bSY)
}
else if(_oz(z,21,e,s,gg)){lOY.wxVkey=2
var oTY=_v()
_(lOY,oTY)
if(_oz(z,22,e,s,gg)){oTY.wxVkey=1
var xUY=_oz(z,23,e,s,gg)
_(oTY,xUY)
var oVY=_n('text')
_rz(z,oVY,'style',24,e,s,gg)
var fWY=_oz(z,25,e,s,gg)
_(oVY,fWY)
_(oTY,oVY)
var cXY=_oz(z,26,e,s,gg)
_(oTY,cXY)
}
else{oTY.wxVkey=2
var hYY=_oz(z,27,e,s,gg)
_(oTY,hYY)
}
oTY.wxXCkey=1
}
else{lOY.wxVkey=3
var oZY=_oz(z,28,e,s,gg)
_(lOY,oZY)
}
lOY.wxXCkey=1
}
cJY.wxXCkey=1
}
else{oHY.wxVkey=3
var c1Y=_v()
_(oHY,c1Y)
if(_oz(z,29,e,s,gg)){c1Y.wxVkey=1
var o2Y=_oz(z,30,e,s,gg)
_(c1Y,o2Y)
}
else if(_oz(z,31,e,s,gg)){c1Y.wxVkey=2
var l3Y=_v()
_(c1Y,l3Y)
if(_oz(z,32,e,s,gg)){l3Y.wxVkey=1
var a4Y=_v()
_(l3Y,a4Y)
if(_oz(z,33,e,s,gg)){a4Y.wxVkey=1
var t5Y=_oz(z,34,e,s,gg)
_(a4Y,t5Y)
var e6Y=_n('text')
_rz(z,e6Y,'class',35,e,s,gg)
var b7Y=_oz(z,36,e,s,gg)
_(e6Y,b7Y)
_(a4Y,e6Y)
var o8Y=_oz(z,37,e,s,gg)
_(a4Y,o8Y)
}
else{a4Y.wxVkey=2
var x9Y=_oz(z,38,e,s,gg)
_(a4Y,x9Y)
}
a4Y.wxXCkey=1
}
else{l3Y.wxVkey=2
var o0Y=_v()
_(l3Y,o0Y)
if(_oz(z,39,e,s,gg)){o0Y.wxVkey=1
var fAZ=_oz(z,40,e,s,gg)
_(o0Y,fAZ)
}
else{o0Y.wxVkey=2
var cBZ=_oz(z,41,e,s,gg)
_(o0Y,cBZ)
}
o0Y.wxXCkey=1
}
l3Y.wxXCkey=1
}
else if(_oz(z,42,e,s,gg)){c1Y.wxVkey=3
var hCZ=_n('text')
_rz(z,hCZ,'style',43,e,s,gg)
var oDZ=_oz(z,44,e,s,gg)
_(hCZ,oDZ)
_(c1Y,hCZ)
}
else if(_oz(z,45,e,s,gg)){c1Y.wxVkey=4
var cEZ=_n('text')
_rz(z,cEZ,'style',46,e,s,gg)
var oFZ=_oz(z,47,e,s,gg)
_(cEZ,oFZ)
_(c1Y,cEZ)
}
else if(_oz(z,48,e,s,gg)){c1Y.wxVkey=5
var lGZ=_n('text')
_rz(z,lGZ,'style',49,e,s,gg)
var aHZ=_oz(z,50,e,s,gg)
_(lGZ,aHZ)
_(c1Y,lGZ)
}
else{c1Y.wxVkey=6
var tIZ=_n('text')
var eJZ=_oz(z,51,e,s,gg)
_(tIZ,eJZ)
_(c1Y,tIZ)
}
c1Y.wxXCkey=1
}
oHY.wxXCkey=1
_(o0X,xGY)
var aBY=_v()
_(o0X,aBY)
if(_oz(z,52,e,s,gg)){aBY.wxVkey=1
var bKZ=_n('view')
_rz(z,bKZ,'class',53,e,s,gg)
var oLZ=_v()
_(bKZ,oLZ)
if(_oz(z,54,e,s,gg)){oLZ.wxVkey=1
var xMZ=_n('text')
var oNZ=_oz(z,55,e,s,gg)
_(xMZ,oNZ)
_(oLZ,xMZ)
var fOZ=_n('view')
_rz(z,fOZ,'class',56,e,s,gg)
var cPZ=_n('view')
_rz(z,cPZ,'class',57,e,s,gg)
var hQZ=_oz(z,58,e,s,gg)
_(cPZ,hQZ)
_(fOZ,cPZ)
var oRZ=_n('text')
_rz(z,oRZ,'class',59,e,s,gg)
var cSZ=_oz(z,60,e,s,gg)
_(oRZ,cSZ)
_(fOZ,oRZ)
var oTZ=_n('view')
_rz(z,oTZ,'class',61,e,s,gg)
var lUZ=_oz(z,62,e,s,gg)
_(oTZ,lUZ)
_(fOZ,oTZ)
var aVZ=_n('text')
_rz(z,aVZ,'class',63,e,s,gg)
var tWZ=_oz(z,64,e,s,gg)
_(aVZ,tWZ)
_(fOZ,aVZ)
var eXZ=_n('view')
_rz(z,eXZ,'class',65,e,s,gg)
var bYZ=_oz(z,66,e,s,gg)
_(eXZ,bYZ)
_(fOZ,eXZ)
_(oLZ,fOZ)
}
else{oLZ.wxVkey=2
var oZZ=_oz(z,67,e,s,gg)
_(oLZ,oZZ)
}
oLZ.wxXCkey=1
_(aBY,bKZ)
}
var tCY=_v()
_(o0X,tCY)
if(_oz(z,68,e,s,gg)){tCY.wxVkey=1
var x1Z=_n('view')
_rz(z,x1Z,'class',69,e,s,gg)
var o2Z=_n('view')
_rz(z,o2Z,'class',70,e,s,gg)
var f3Z=_v()
_(o2Z,f3Z)
if(_oz(z,71,e,s,gg)){f3Z.wxVkey=1
var c4Z=_n('view')
_rz(z,c4Z,'class',72,e,s,gg)
var h5Z=_oz(z,73,e,s,gg)
_(c4Z,h5Z)
_(f3Z,c4Z)
}
var o6Z=_n('text')
_rz(z,o6Z,'class',74,e,s,gg)
var c7Z=_oz(z,75,e,s,gg)
_(o6Z,c7Z)
_(o2Z,o6Z)
var o8Z=_n('text')
var l9Z=_oz(z,76,e,s,gg)
_(o8Z,l9Z)
_(o2Z,o8Z)
f3Z.wxXCkey=1
_(x1Z,o2Z)
var a0Z=_n('view')
_rz(z,a0Z,'class',77,e,s,gg)
_(x1Z,a0Z)
var tA1=_n('view')
_rz(z,tA1,'class',78,e,s,gg)
var eB1=_n('view')
_rz(z,eB1,'class',79,e,s,gg)
var oD1=_n('view')
_rz(z,oD1,'class',80,e,s,gg)
var xE1=_oz(z,81,e,s,gg)
_(oD1,xE1)
_(eB1,oD1)
var bC1=_v()
_(eB1,bC1)
if(_oz(z,82,e,s,gg)){bC1.wxVkey=1
var oF1=_n('view')
_rz(z,oF1,'class',83,e,s,gg)
var fG1=_oz(z,84,e,s,gg)
_(oF1,fG1)
_(bC1,oF1)
}
bC1.wxXCkey=1
_(tA1,eB1)
var cH1=_n('view')
_rz(z,cH1,'class',85,e,s,gg)
var hI1=_oz(z,86,e,s,gg)
_(cH1,hI1)
_(tA1,cH1)
_(x1Z,tA1)
_(tCY,x1Z)
}
else{tCY.wxVkey=2
var oJ1=_n('view')
_rz(z,oJ1,'class',87,e,s,gg)
var cK1=_v()
_(oJ1,cK1)
var oL1=function(aN1,lM1,tO1,gg){
var bQ1=_v()
_(tO1,bQ1)
if(_oz(z,90,aN1,lM1,gg)){bQ1.wxVkey=1
var oR1=_n('view')
_rz(z,oR1,'class',91,aN1,lM1,gg)
var xS1=_v()
_(oR1,xS1)
if(_oz(z,92,aN1,lM1,gg)){xS1.wxVkey=1
var oT1=_n('view')
_rz(z,oT1,'class',93,aN1,lM1,gg)
var fU1=_n('view')
_rz(z,fU1,'class',94,aN1,lM1,gg)
var cV1=_oz(z,95,aN1,lM1,gg)
_(fU1,cV1)
_(oT1,fU1)
_(xS1,oT1)
}
var hW1=_mz(z,'view',['class',96,'style',1],[],aN1,lM1,gg)
var oX1=_v()
_(hW1,oX1)
if(_oz(z,98,aN1,lM1,gg)){oX1.wxVkey=1
var cY1=_n('view')
_rz(z,cY1,'class',99,aN1,lM1,gg)
_(oX1,cY1)
}
else{oX1.wxVkey=2
var oZ1=_n('view')
_rz(z,oZ1,'class',100,aN1,lM1,gg)
var l11=_oz(z,101,aN1,lM1,gg)
_(oZ1,l11)
_(oX1,oZ1)
}
oX1.wxXCkey=1
_(oR1,hW1)
var a21=_n('view')
_rz(z,a21,'class',102,aN1,lM1,gg)
var t31=_oz(z,103,aN1,lM1,gg)
_(a21,t31)
_(oR1,a21)
xS1.wxXCkey=1
_(bQ1,oR1)
}
else{bQ1.wxVkey=2
var e41=_n('view')
_rz(z,e41,'class',104,aN1,lM1,gg)
var b51=_v()
_(e41,b51)
if(_oz(z,105,aN1,lM1,gg)){b51.wxVkey=1
var o61=_n('view')
_rz(z,o61,'class',106,aN1,lM1,gg)
var x71=_n('view')
_rz(z,x71,'class',107,aN1,lM1,gg)
var o81=_oz(z,108,aN1,lM1,gg)
_(x71,o81)
_(o61,x71)
_(b51,o61)
}
var f91=_n('view')
_rz(z,f91,'class',109,aN1,lM1,gg)
_(e41,f91)
var c01=_n('view')
_rz(z,c01,'class',110,aN1,lM1,gg)
var hA2=_oz(z,111,aN1,lM1,gg)
_(c01,hA2)
_(e41,c01)
b51.wxXCkey=1
_(bQ1,e41)
}
bQ1.wxXCkey=1
return tO1
}
cK1.wxXCkey=2
_2z(z,88,oL1,e,s,gg,cK1,'item','index','index')
_(tCY,oJ1)
}
var eDY=_v()
_(o0X,eDY)
if(_oz(z,112,e,s,gg)){eDY.wxVkey=1
var oB2=_v()
_(eDY,oB2)
if(_oz(z,113,e,s,gg)){oB2.wxVkey=1
var cC2=_mz(z,'button',['bind:tap',114,'class',1],[],e,s,gg)
var oD2=_oz(z,116,e,s,gg)
_(cC2,oD2)
_(oB2,cC2)
}
else{oB2.wxVkey=2
var lE2=_v()
_(oB2,lE2)
if(_oz(z,117,e,s,gg)){lE2.wxVkey=1
var tG2=_mz(z,'button',['bind:tap',118,'class',1],[],e,s,gg)
var eH2=_oz(z,120,e,s,gg)
_(tG2,eH2)
_(lE2,tG2)
}
var aF2=_v()
_(oB2,aF2)
if(_oz(z,121,e,s,gg)){aF2.wxVkey=1
var bI2=_mz(z,'button',['bind:error',122,'class',1,'openType',2],[],e,s,gg)
var oJ2=_oz(z,125,e,s,gg)
_(bI2,oJ2)
_(aF2,bI2)
}
lE2.wxXCkey=1
aF2.wxXCkey=1
}
oB2.wxXCkey=1
}
else{eDY.wxVkey=2
var xK2=_v()
_(eDY,xK2)
if(_oz(z,126,e,s,gg)){xK2.wxVkey=1
var oL2=_mz(z,'button',['bind:tap',127,'class',1],[],e,s,gg)
var fM2=_oz(z,129,e,s,gg)
_(oL2,fM2)
_(xK2,oL2)
var cN2=_mz(z,'button',['bind:error',130,'class',1,'openType',2],[],e,s,gg)
var hO2=_oz(z,133,e,s,gg)
_(cN2,hO2)
_(xK2,cN2)
}
else if(_oz(z,134,e,s,gg)){xK2.wxVkey=2
var oP2=_mz(z,'button',['bind:error',135,'class',1,'openType',2],[],e,s,gg)
var cQ2=_oz(z,138,e,s,gg)
_(oP2,cQ2)
_(xK2,oP2)
}
else if(_oz(z,139,e,s,gg)){xK2.wxVkey=3
var oR2=_mz(z,'button',['bind:tap',140,'class',1,'openType',2],[],e,s,gg)
var lS2=_oz(z,143,e,s,gg)
_(oR2,lS2)
_(xK2,oR2)
}
xK2.wxXCkey=1
}
var bEY=_v()
_(o0X,bEY)
if(_oz(z,144,e,s,gg)){bEY.wxVkey=1
var aT2=_mz(z,'half-modal',['show',145,'title',1],[],e,s,gg)
var tU2=_n('view')
_rz(z,tU2,'class',147,e,s,gg)
var eV2=_v()
_(tU2,eV2)
var bW2=function(xY2,oX2,oZ2,gg){
var c22=_n('view')
_rz(z,c22,'class',150,xY2,oX2,gg)
var h32=_oz(z,151,xY2,oX2,gg)
_(c22,h32)
_(oZ2,c22)
return oZ2
}
eV2.wxXCkey=2
_2z(z,148,bW2,e,s,gg,eV2,'item','index','index')
_(aT2,tU2)
var o42=_mz(z,'button',['bindtap',152,'class',1],[],e,s,gg)
var c52=_oz(z,154,e,s,gg)
_(o42,c52)
_(aT2,o42)
_(bEY,aT2)
}
var o62=_mz(z,'canvas',['hidden',-1,'canvasId',155,'id',1,'type',2],[],e,s,gg)
_(o0X,o62)
lAY.wxXCkey=1
aBY.wxXCkey=1
tCY.wxXCkey=1
eDY.wxXCkey=1
bEY.wxXCkey=1
bEY.wxXCkey=3
_(r,o0X)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/free-order-sharing/components/operation-area/index.wxml'] = [$gwx97_XC_35, './train/pages/free-order-sharing/components/operation-area/index.wxml'];else __wxAppCode__['train/pages/free-order-sharing/components/operation-area/index.wxml'] = $gwx97_XC_35( './train/pages/free-order-sharing/components/operation-area/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/free-order-sharing/components/operation-area/index.wxss'] = setCssToHead([".",[1],"container{background:#fff;border-radius:",[0,26],";box-sizing:border-box;padding:",[0,36]," 0;position:relative;text-align:center;width:100%}\n.",[1],"has-invitee.",[1],"container{margin-top:",[0,-162],"}\n.",[1],"title{color:rgba(0,0,0,.84);font-size:",[0,36],";font-weight:600;line-height:",[0,50],"}\n.",[1],"subtitle{align-items:center;color:rgba(0,0,0,.72);display:flex;font-size:",[0,30],";justify-content:center;line-height:",[0,42],";margin-top:",[0,6],";min-height:",[0,42],"}\n.",[1],"time-countdown{align-items:center;display:inline-flex;height:",[0,42],";margin-left:",[0,24],"}\n.",[1],"time-countdown \x3e .",[1],"item{background:rgba(245,76,73,.12);border-radius:",[0,6],";color:#dd3239;display:inline-block;font-size:",[0,24],";font-weight:700;height:",[0,32],";line-height:",[0,32],";text-align:center;width:",[0,42],"}\n.",[1],"time-countdown \x3e .",[1],"colon{color:rgba(245,76,73,.12)}\n.",[1],"time-countdown.",[1],"end \x3e .",[1],"item{background:rgba(0,0,0,.42);color:hsla(0,0%,100%,.84)}\n.",[1],"time-countdown.",[1],"end \x3e .",[1],"colon{color:rgba(0,0,0,.42)}\n.",[1],"free-order-seal{background:url(\x22https://p0.meituan.net/travelcube/920fef51d67db389a5db9b882116fd5419766.png\x22) no-repeat;background-size:100%;height:",[0,162],";position:absolute;right:",[0,2],";top:",[0,2],";width:",[0,162],"}\n.",[1],"fos--user-list{display:flex;justify-content:center;margin:",[0,60]," 0}\n.",[1],"fos--user-list-item{position:relative;width:",[0,84],"}\n.",[1],"fos--user-list-item:not(:last-child){margin-right:",[0,50],"}\n.",[1],"fos--user-list-item \x3e .",[1],"avatar{background:url(\x22https://p0.meituan.net/travelcube/31b7dc4a5c9d0fb68e533a2cd91e5fac6169.png\x22) no-repeat;background-size:100%;border-radius:50%;height:",[0,84],";position:relative;width:",[0,84],";z-index:3}\n.",[1],"fos--user-list-item.",[1],"complete \x3e .",[1],"avatar{box-shadow:inset 0 0 0 ",[0,6]," #f54c49}\n.",[1],"fos--user-list-item \x3e .",[1],"avatar \x3e .",[1],"check{background:url(\x22https://p0.meituan.net/travelcube/cf23172b5f21c952b7dbf6cc6460cef91283.png\x22) no-repeat;background-size:100%;border-radius:50%;bottom:",[0,-4],";height:",[0,28],";position:absolute;right:0;width:",[0,28],"}\n.",[1],"fos--user-list-item \x3e .",[1],"avatar \x3e .",[1],"initiator{background-image:linear-gradient(-45deg,#ffe85f,#ffd100);box-shadow:0 0 0 ",[0,2]," #fff;top:",[0,60],";white-space:nowrap}\n.",[1],"fos--user-list-item \x3e .",[1],"avatar \x3e .",[1],"initiator,.",[1],"fos--user-list-item-tip{border-radius:",[0,14],";font-size:",[0,20],";line-height:",[0,28],";padding:0 ",[0,12],";position:absolute}\n.",[1],"fos--user-list-item-tip{background:#888;bottom:100%;color:#fff;left:50%;max-width:7em;transform:translate3d(-50%,",[0,-8],",0)}\n.",[1],"fos--user-list-item-tip \x3e .",[1],"text{max-width:7em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"fos--user-list-item-tip::before{border:",[0,4]," solid transparent;border-top-color:#888;content:\x22\x22;left:50%;position:absolute;top:100%;transform:translate3d(-50%,0,0)}\n.",[1],"fos--user-list-item.",[1],"complete \x3e .",[1],"fos--user-list-item-tip{background:linear-gradient(45deg,#f54c49,#ff8481)}\n.",[1],"fos--user-list-item.",[1],"complete \x3e .",[1],"fos--user-list-item-tip::before{border-top-color:#f54c49}\n.",[1],"fos--user-list-item + .",[1],"fos--user-list-item::before{background-color:#f5f5f7;content:\x22\x22;height:",[0,12],";margin-right:",[0,-1],";margin-top:",[0,-6],";position:absolute;right:100%;top:",[0,42],";width:",[0,52],"}\n.",[1],"fos--user-list-item.",[1],"complete + .",[1],"fos--user-list-item.",[1],"complete::before{background:url(\x22https://p0.meituan.net/travelcube/04a7764f35617ccb5b158154153880782088.png\x22) no-repeat;background-position:",[0,-20]," 0;background-size:cover;content:\x22\x22;height:",[0,12],";margin-right:",[0,-5],";margin-top:",[0,-6],";position:absolute;right:100%;top:",[0,42],";width:",[0,60],"}\n.",[1],"fos--user-list-item.",[1],"complete + .",[1],"fos--user-list-item::before{background-image:linear-gradient(270deg,#f5f5f7,#f54c49 94%)}\n.",[1],"fos--user-list-item.",[1],"complete::after{background:#f54c49;border:",[0,2]," solid #fff}\n.",[1],"fos--user-list-item \x3e .",[1],"nickname{color:rgba(0,0,0,.42);font-size:",[0,20],";line-height:",[0,28],";margin-top:",[0,10],";max-width:",[0,100],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"fos--user-list-item.",[1],"complete \x3e .",[1],"nickname{color:rgba(0,0,0,.72)}\n.",[1],"reward{align-items:stretch;background:#fff6ed;border-radius:",[0,12],";display:flex;height:",[0,162],";margin:",[0,24]," ",[0,30]," ",[0,42],"}\n.",[1],"reward-tag{background:#ffddc1;border-radius:",[0,12]," 0;color:#a23c01;font-size:",[0,20],";left:0;line-height:",[0,32],";padding:0 ",[0,12],";position:absolute;top:0}\n.",[1],"reward-left{box-sizing:border-box;color:#e75400;font-size:",[0,22],";font-weight:600;line-height:",[0,30],";min-width:",[0,166],";padding-top:",[0,42],";position:relative}\n.",[1],"reward-left \x3e .",[1],"num{font-size:",[0,60],";font-weight:700;line-height:",[0,84],"}\n.",[1],"fos--reward-divider{border-right:1px dashed #ffc290;position:relative;transform:scaleX(.5)}\n.",[1],"fos--reward-divider::after,.",[1],"fos--reward-divider::before{background-color:#fff;border-radius:50%;content:\x22\x22;height:",[0,20],";left:",[0,-20],";position:absolute;width:",[0,40],"}\n.",[1],"fos--reward-divider::before{top:",[0,-10],"}\n.",[1],"fos--reward-divider::after{bottom:",[0,-10],"}\n.",[1],"reward-right{align-items:center;display:flex;flex:1;padding:0 ",[0,30]," 0 ",[0,24],";text-align:left}\n.",[1],"reward-info{flex:1}\n.",[1],"reward-complete{color:#e4610b;font-size:",[0,26],";line-height:",[0,37],";padding-right:",[0,24],"}\n.",[1],"reward-name{color:rgba(0,0,0,.84);font-size:",[0,30],";font-weight:500;line-height:",[0,42],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"reward-expiration{align-items:center;color:rgba(0,0,0,.42);display:flex;font-size:",[0,24],";line-height:",[0,33],"}\n.",[1],"reward-desc-icon{background:url(\x22https://p0.meituan.net/travelcube/39d4716b17a53a84ca531441dddf7ac71331.png\x22) no-repeat;background-size:100%;display:inline-block;height:",[0,24],";margin-left:",[0,12],";width:",[0,24],"}\n.",[1],"fos--mt-style-button{background:#ffd100;border-radius:",[0,100],";color:rgba(0,0,0,.84);font-size:",[0,30],";font-weight:600;height:",[0,90],";line-height:",[0,90],";margin-bottom:",[0,12],";overflow:visible;width:",[0,642],"}\n.",[1],"fos--mt-style-button:nth-of-type(2){background:rgba(0,0,0,.06)!important;margin-bottom:0}\n.",[1],"fos--mt-style-button::after{display:none}\n.",[1],"fos--mt-style-button.",[1],"continue{animation:fosInviteButtonBreathe .45s linear infinite alternate-reverse}\n@keyframes fosInviteButtonBreathe{0%{transform:scale(.95)}\n100%{transform:scale(1)}\n}.",[1],"fos--mt-style-button-tag{background:#f54c49;border-radius:",[0,18]," ",[0,18]," ",[0,18]," 0;color:#fff;font-size:",[0,20],";font-weight:400;height:",[0,36],";left:50%;line-height:",[0,36],";margin-left:",[0,-4],";padding:0 ",[0,12],";position:absolute;top:",[0,-24],"}\n.",[1],"welfare-desc{color:rgba(0,0,0,.84);font-size:",[0,32],";line-height:",[0,45],";padding:",[0,42]," ",[0,36]," ",[0,78],";text-align:left}\n.",[1],"welfare-desc \x3e .",[1],"p + .",[1],"p{margin-top:",[0,6],"}\n",],undefined,{path:"./train/pages/free-order-sharing/components/operation-area/index.wxss"});
}$gwx97_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_36 || [];
function gz$gwx97_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'participation-guide-container'])
Z([3,'participation-guide-header'])
Z([3,'参与指南'])
Z([3,'participation-guide-list'])
Z([[7],[3,'list']])
Z([3,'url'])
Z([[2,'>'],[[7],[3,'index']],[1,0]])
Z([3,'participation-guide-arrow'])
Z([3,'participation-guide-item'])
Z([3,'participation-guide-icon'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([3,'participation-guide-text'])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_36=true;
var x=['./train/pages/free-order-sharing/components/participation-guide/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_36_1()
var a82=_n('view')
_rz(z,a82,'class',0,e,s,gg)
var t92=_n('view')
_rz(z,t92,'class',1,e,s,gg)
var e02=_oz(z,2,e,s,gg)
_(t92,e02)
_(a82,t92)
var bA3=_n('view')
_rz(z,bA3,'class',3,e,s,gg)
var oB3=_v()
_(bA3,oB3)
var xC3=function(fE3,oD3,cF3,gg){
var oH3=_v()
_(cF3,oH3)
if(_oz(z,6,fE3,oD3,gg)){oH3.wxVkey=1
var cI3=_n('view')
_rz(z,cI3,'class',7,fE3,oD3,gg)
_(oH3,cI3)
}
var oJ3=_n('view')
_rz(z,oJ3,'class',8,fE3,oD3,gg)
var lK3=_mz(z,'image',['class',9,'src',1],[],fE3,oD3,gg)
_(oJ3,lK3)
var aL3=_n('view')
_rz(z,aL3,'class',11,fE3,oD3,gg)
var tM3=_oz(z,12,fE3,oD3,gg)
_(aL3,tM3)
_(oJ3,aL3)
_(cF3,oJ3)
oH3.wxXCkey=1
return cF3
}
oB3.wxXCkey=4
_2z(z,4,xC3,e,s,gg,oB3,'item','index','url')
_(a82,bA3)
_(r,a82)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/free-order-sharing/components/participation-guide/index.wxml'] = [$gwx97_XC_36, './train/pages/free-order-sharing/components/participation-guide/index.wxml'];else __wxAppCode__['train/pages/free-order-sharing/components/participation-guide/index.wxml'] = $gwx97_XC_36( './train/pages/free-order-sharing/components/participation-guide/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/free-order-sharing/components/participation-guide/index.wxss'] = setCssToHead([".",[1],"participation-guide-container{background:#fff;border-radius:",[0,26],";box-sizing:border-box;margin-top:",[0,18],";padding:",[0,24]," ",[0,30]," ",[0,36],";width:100%}\n.",[1],"participation-guide-header{color:rgba(0,0,0,.84);font-size:",[0,30],";font-weight:600;line-height:",[0,42],"}\n.",[1],"participation-guide-list{display:flex;justify-content:space-between;margin-top:",[0,30],"}\n.",[1],"participation-guide-item{text-align:center}\n.",[1],"participation-guide-icon{height:",[0,36],";width:",[0,36],"}\n.",[1],"participation-guide-text{color:rgba(0,0,0,.84);font-size:",[0,24],";line-height:",[0,32],";margin-top:",[0,18],"}\n.",[1],"participation-guide-arrow{background-image:url(\x22https://p1.meituan.net/travelcube/b191d8367736cf5b70e863379c797e31809.png\x22);background-repeat:no-repeat;background-size:100%;height:",[0,24],";margin-top:",[0,6],";width:",[0,56],"}\n",],undefined,{path:"./train/pages/free-order-sharing/components/participation-guide/index.wxss"});
}$gwx97_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_37 || [];
function gz$gwx97_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'header-img '],[[2,'?:'],[[7],[3,'hideButton']],[1,'has-invitee'],[1,'']]])
Z([3,'ticket-info'])
Z([3,'ticket-info-top'])
Z([3,'ticket-info-station'])
Z([a,[[6],[[7],[3,'ticketInfo']],[3,'fromStationName']]])
Z([3,'ticket-info-arrow'])
Z([3,'train-code'])
Z([a,[[6],[[7],[3,'ticketInfo']],[3,'trainCode']]])
Z(z[3])
Z([a,[[6],[[7],[3,'ticketInfo']],[3,'toStationName']]])
Z([3,'ticket-info-bottom'])
Z([3,'seat-type'])
Z([a,[[6],[[7],[3,'ticketInfo']],[3,'seatTypeName']]])
Z([3,'ticket-info-amount'])
Z([[7],[3,'freeAmount']])
Z([3,'fos--free-amount'])
Z([a,[3,' ¥'],[[7],[3,'freeAmount']],[3,' ']])
Z([3,'¥'])
Z([3,'amount-num'])
Z([a,[[7],[3,'orderAmountAfterFree']]])
Z([3,'handleInviteButtonClick'])
Z([3,'fos--invite-btn'])
Z([3,'share'])
Z([3,'fos--invite-btn-icon'])
Z([3,'fos--invite-btn-text'])
Z([a,[[7],[3,'buttonText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_37=true;
var x=['./train/pages/free-order-sharing/components/ticket-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_37_1()
var bO3=_n('view')
_rz(z,bO3,'class',0,e,s,gg)
var oP3=_n('view')
_rz(z,oP3,'class',1,e,s,gg)
var xQ3=_n('view')
_rz(z,xQ3,'class',2,e,s,gg)
var oR3=_n('view')
_rz(z,oR3,'class',3,e,s,gg)
var fS3=_oz(z,4,e,s,gg)
_(oR3,fS3)
_(xQ3,oR3)
var cT3=_n('view')
_rz(z,cT3,'class',5,e,s,gg)
var hU3=_n('view')
_rz(z,hU3,'class',6,e,s,gg)
var oV3=_oz(z,7,e,s,gg)
_(hU3,oV3)
_(cT3,hU3)
_(xQ3,cT3)
var cW3=_n('view')
_rz(z,cW3,'class',8,e,s,gg)
var oX3=_oz(z,9,e,s,gg)
_(cW3,oX3)
_(xQ3,cW3)
_(oP3,xQ3)
var lY3=_n('view')
_rz(z,lY3,'class',10,e,s,gg)
var aZ3=_n('view')
_rz(z,aZ3,'class',11,e,s,gg)
var t13=_oz(z,12,e,s,gg)
_(aZ3,t13)
_(lY3,aZ3)
var e23=_n('view')
_rz(z,e23,'class',13,e,s,gg)
var b33=_v()
_(e23,b33)
if(_oz(z,14,e,s,gg)){b33.wxVkey=1
var o43=_n('view')
_rz(z,o43,'class',15,e,s,gg)
var x53=_oz(z,16,e,s,gg)
_(o43,x53)
_(b33,o43)
}
var o63=_n('text')
var f73=_oz(z,17,e,s,gg)
_(o63,f73)
_(e23,o63)
var c83=_n('text')
_rz(z,c83,'class',18,e,s,gg)
var h93=_oz(z,19,e,s,gg)
_(c83,h93)
_(e23,c83)
b33.wxXCkey=1
_(lY3,e23)
_(oP3,lY3)
_(bO3,oP3)
var o03=_mz(z,'button',['bindtap',20,'class',1,'openType',2],[],e,s,gg)
var cA4=_n('view')
_rz(z,cA4,'class',23,e,s,gg)
_(o03,cA4)
var oB4=_n('text')
_rz(z,oB4,'class',24,e,s,gg)
var lC4=_oz(z,25,e,s,gg)
_(oB4,lC4)
_(o03,oB4)
_(bO3,o03)
_(r,bO3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/free-order-sharing/components/ticket-info/index.wxml'] = [$gwx97_XC_37, './train/pages/free-order-sharing/components/ticket-info/index.wxml'];else __wxAppCode__['train/pages/free-order-sharing/components/ticket-info/index.wxml'] = $gwx97_XC_37( './train/pages/free-order-sharing/components/ticket-info/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/free-order-sharing/components/ticket-info/index.wxss'] = setCssToHead([".",[1],"header-img{background-image:url(\x22https://p0.meituan.net/travelcube/61a7d1e5cf98d840773d5a66a7267e19636440.webp@750w_80q\x22);background-repeat:no-repeat;background-size:100%;box-sizing:border-box;height:",[0,906],";padding-top:",[0,380],";text-align:center;width:100%}\n.",[1],"has-invitee.",[1],"header-img{background-image:url(\x22https://p1.meituan.net/travelcube/ac57ce6fb77f1a13b5821e9dd8128e041109200.png@750w_80q\x22);height:",[0,800],";padding-top:",[0,280],"}\n.",[1],"ticket-info{height:",[0,151],";margin:auto;padding:",[0,12]," 0 ",[0,8],";width:",[0,570],"}\n.",[1],"has-invitee \x3e .",[1],"ticket-info{height:",[0,137],";padding:",[0,24]," 0 ",[0,10],";width:",[0,550],"}\n.",[1],"ticket-info \x3e .",[1],"ticket-info-top{align-items:center;color:#000;display:flex;justify-content:space-between}\n.",[1],"ticket-info .",[1],"ticket-info-station{font-size:",[0,42],";font-weight:600;line-height:",[0,59],"}\n.",[1],"has-invitee \x3e .",[1],"ticket-info .",[1],"ticket-info-station{font-size:",[0,36],";line-height:",[0,40],"}\n.",[1],"ticket-info .",[1],"ticket-info-arrow{background-image:url(\x22https://p0.meituan.net/travelcube/b12c0e39e6af05610bdb3308ce1e067c900.png\x22);background-size:100%;height:",[0,11],";position:relative;width:",[0,112],"}\n.",[1],"ticket-info .",[1],"ticket-info-arrow \x3e .",[1],"train-code{bottom:100%;font-size:",[0,28],";height:",[0,36],";left:0;line-height:",[0,36],";position:absolute;text-align:center;width:100%}\n.",[1],"ticket-info-bottom{align-items:flex-end;color:rgba(0,0,0,.6);display:flex;justify-content:space-between}\n.",[1],"ticket-info .",[1],"seat-type{font-size:",[0,30],";line-height:",[0,42],";margin-bottom:",[0,10],"}\n.",[1],"has-invitee \x3e .",[1],"ticket-info .",[1],"seat-type{font-size:",[0,24],";line-height:",[0,33],"}\n.",[1],"ticket-info-amount{color:#dd3239;font-size:",[0,30],";font-weight:700}\n.",[1],"has-invitee \x3e .",[1],"ticket-info .",[1],"ticket-info-amount{font-size:",[0,26],"}\n.",[1],"ticket-info .",[1],"amount-num{font-size:",[0,54],";margin-left:",[0,4],"}\n.",[1],"has-invitee .",[1],"amount-num{font-size:",[0,48],";margin-left:",[0,2],"}\n.",[1],"fos--free-amount{color:rgba(0,0,0,.6);display:inline-block;font-weight:400;margin-right:",[0,12],";position:relative}\n.",[1],"fos--free-amount::before{background-color:currentColor;bottom:50%;content:\x22\x22;height:",[0,2],";left:",[0,-6],";position:absolute;right:",[0,-6],"}\n.",[1],"fos--invite-btn{align-items:center;animation:fosInviteButtonBreathe .45s linear infinite alternate-reverse;background-color:initial;background-image:url(\x22https://p0.meituan.net/travelcube/500e2b8bf061e710afe59c91bd8d729d6510.webp\x22);background-repeat:no-repeat;background-size:100%;border-radius:",[0,50],";box-shadow:0 ",[0,12]," ",[0,18]," 0 #c2100d,inset 0 ",[0,-2]," ",[0,4]," ",[0,1]," rgba(194,16,13,.36);box-sizing:border-box;display:flex;height:",[0,96],";justify-content:center;margin:",[0,195]," auto auto;padding-bottom:",[0,10],";width:",[0,520],"}\n.",[1],"fos--invite-btn::after{display:none}\n.",[1],"fos--invite-btn-text{color:#be5729;font-size:",[0,30],";font-weight:600}\n.",[1],"fos--invite-btn-icon{background-image:url(\x22https://p0.meituan.net/travelcube/9546f633e09f3128949830a25dc042ea6004.png\x22);background-repeat:no-repeat;background-size:100%;height:",[0,42],";margin-right:",[0,18],";width:",[0,52],"}\n.",[1],"has-invitee \x3e .",[1],"fos--invite-btn{display:none}\n@keyframes fosInviteButtonBreathe{0%{transform:scale(.95)}\n100%{transform:scale(1)}\n}",],undefined,{path:"./train/pages/free-order-sharing/components/ticket-info/index.wxss"});
}$gwx97_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_38 || [];
function gz$gwx97_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'list']],[[6],[[7],[3,'list']],[3,'length']]])
Z([3,'container'])
Z([3,'header'])
Z([3,'免单中奖人'])
Z([3,'list'])
Z([a,[3,'max-height: '],[[2,'?:'],[[7],[3,'isExpandAll']],[[2,'*'],[[6],[[7],[3,'list']],[3,'length']],[1,148]],[1,'']],[3,'rpx']])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'item'])
Z([3,'avatar-wrapper'])
Z([3,'avatar'])
Z([[6],[[7],[3,'item']],[3,'avatarImage']])
Z([[6],[[7],[3,'item']],[3,'userSelf']])
Z([3,'user-self-tag'])
Z([3,'自己'])
Z([3,'item-info-wrapper'])
Z([3,'item-info'])
Z([3,'item-info-name'])
Z([a,[[6],[[7],[3,'item']],[3,'passengerName']]])
Z([a,[[6],[[7],[3,'item']],[3,'mobileNo']]])
Z([3,'item-order-time'])
Z([a,[[6],[[7],[3,'item']],[3,'submitOrderTime']],[3,'下单']])
Z([3,'item-right'])
Z([3,' 已获得'])
Z([3,'item-right-red'])
Z([3,'幸运免单'])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,4]])
Z([3,'handleExpandChange'])
Z([a,[3,'fos-wl--expand-btn '],[[2,'?:'],[[7],[3,'isExpandAll']],[1,'open'],[1,'']]])
Z([a,[[2,'?:'],[[7],[3,'isExpandAll']],[1,'收起'],[1,'展开全部']]])
Z([3,'icon'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_38=true;
var x=['./train/pages/free-order-sharing/components/winning-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_38_1()
var tE4=_v()
_(r,tE4)
if(_oz(z,0,e,s,gg)){tE4.wxVkey=1
var eF4=_n('view')
_rz(z,eF4,'class',1,e,s,gg)
var oH4=_n('view')
_rz(z,oH4,'class',2,e,s,gg)
var xI4=_oz(z,3,e,s,gg)
_(oH4,xI4)
_(eF4,oH4)
var oJ4=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var fK4=_v()
_(oJ4,fK4)
var cL4=function(oN4,hM4,cO4,gg){
var lQ4=_n('view')
_rz(z,lQ4,'class',8,oN4,hM4,gg)
var aR4=_n('view')
_rz(z,aR4,'class',9,oN4,hM4,gg)
var eT4=_mz(z,'image',['class',10,'src',1],[],oN4,hM4,gg)
_(aR4,eT4)
var tS4=_v()
_(aR4,tS4)
if(_oz(z,12,oN4,hM4,gg)){tS4.wxVkey=1
var bU4=_n('view')
_rz(z,bU4,'class',13,oN4,hM4,gg)
var oV4=_oz(z,14,oN4,hM4,gg)
_(bU4,oV4)
_(tS4,bU4)
}
tS4.wxXCkey=1
_(lQ4,aR4)
var xW4=_n('view')
_rz(z,xW4,'class',15,oN4,hM4,gg)
var oX4=_n('view')
_rz(z,oX4,'class',16,oN4,hM4,gg)
var fY4=_n('text')
_rz(z,fY4,'class',17,oN4,hM4,gg)
var cZ4=_oz(z,18,oN4,hM4,gg)
_(fY4,cZ4)
_(oX4,fY4)
var h14=_n('text')
var o24=_oz(z,19,oN4,hM4,gg)
_(h14,o24)
_(oX4,h14)
_(xW4,oX4)
var c34=_n('view')
_rz(z,c34,'class',20,oN4,hM4,gg)
var o44=_n('text')
var l54=_oz(z,21,oN4,hM4,gg)
_(o44,l54)
_(c34,o44)
_(xW4,c34)
_(lQ4,xW4)
var a64=_n('view')
_rz(z,a64,'class',22,oN4,hM4,gg)
var t74=_oz(z,23,oN4,hM4,gg)
_(a64,t74)
var e84=_n('text')
_rz(z,e84,'class',24,oN4,hM4,gg)
var b94=_oz(z,25,oN4,hM4,gg)
_(e84,b94)
_(a64,e84)
_(lQ4,a64)
_(cO4,lQ4)
return cO4
}
fK4.wxXCkey=4
_2z(z,6,cL4,e,s,gg,fK4,'item','index','index')
_(eF4,oJ4)
var bG4=_v()
_(eF4,bG4)
if(_oz(z,26,e,s,gg)){bG4.wxVkey=1
var o04=_mz(z,'button',['bind:tap',27,'class',1],[],e,s,gg)
var xA5=_oz(z,29,e,s,gg)
_(o04,xA5)
var oB5=_n('view')
_rz(z,oB5,'class',30,e,s,gg)
_(o04,oB5)
_(bG4,o04)
}
bG4.wxXCkey=1
_(tE4,eF4)
}
tE4.wxXCkey=1
tE4.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/free-order-sharing/components/winning-list/index.wxml'] = [$gwx97_XC_38, './train/pages/free-order-sharing/components/winning-list/index.wxml'];else __wxAppCode__['train/pages/free-order-sharing/components/winning-list/index.wxml'] = $gwx97_XC_38( './train/pages/free-order-sharing/components/winning-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/free-order-sharing/components/winning-list/index.wxss'] = setCssToHead([".",[1],"container{background:#fff;border-radius:",[0,26],";box-sizing:border-box;margin-top:",[0,18],";padding:",[0,24]," 0 ",[0,36]," ",[0,30],";width:100%}\n.",[1],"header{color:rgba(0,0,0,.84);font-size:",[0,30],";font-weight:600;line-height:",[0,42],"}\n.",[1],"subtitle{color:rgba(0,0,0,.6);font-size:",[0,24],";line-height:",[0,32],";margin-top:",[0,4],"}\n.",[1],"list{margin-top:",[0,6],";max-height:",[0,592],";overflow:hidden;transition:max-height .5s}\n.",[1],"item{align-items:center;box-sizing:border-box;display:flex;height:",[0,148],";padding-right:",[0,30],";width:100%}\n.",[1],"item + .",[1],"item{box-shadow:inset 0 1px 0 0 rgba(0,0,0,.06)}\n.",[1],"avatar-wrapper{border:",[0,1]," solid rgba(0,0,0,.06);border-radius:50%;box-sizing:border-box;height:",[0,72],";position:relative;width:",[0,72],"}\n.",[1],"avatar-wrapper \x3e .",[1],"avatar{border-radius:50%;height:100%;width:100%}\n.",[1],"user-self-tag{background:linear-gradient(-45deg,#ffe85f,#ffd100);border:",[0,2]," solid #fff;border-radius:",[0,14],";color:rgba(0,0,0,.84);font-size:",[0,20],";height:",[0,28],";left:50%;line-height:",[0,28],";margin-left:",[0,-32],";margin-top:",[0,-14],";position:absolute;text-align:center;top:100%;width:",[0,64],"}\n.",[1],"item-info-wrapper{flex:1;margin:0 ",[0,24],"}\n.",[1],"item-info{color:rgba(0,0,0,.84);font-size:",[0,30],";line-height:",[0,42],"}\n.",[1],"item-info-name{margin-right:",[0,12],"}\n.",[1],"item-order-time{color:rgba(0,0,0,.42);font-size:",[0,22],";line-height:",[0,30],"}\n.",[1],"item-right{color:rgba(0,0,0,.42);font-size:",[0,24],";font-weight:500;line-height:",[0,33],"}\n.",[1],"item-right-red{color:#dd3239;margin-left:",[0,6],"}\n.",[1],"fos-wl--expand-btn{background:#fff;border-radius:",[0,6],";color:rgba(0,0,0,.72);font-size:",[0,24],";height:",[0,60],";line-height:",[0,60],";margin-top:",[0,18],";position:relative;width:",[0,642],"}\n.",[1],"fos-wl--expand-btn::after{border:1px solid rgba(0,0,0,.24);border-radius:",[0,12],";content:\x22\x22;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n.",[1],"fos-wl--expand-btn \x3e .",[1],"icon{background-image:url(\x22https://p0.meituan.net/travelcube/8785c1fb0a1332983e731eeb67cec1d2980.png\x22);background-repeat:no-repeat;background-size:100%;display:inline-block;height:",[0,24],";margin-left:",[0,12],";width:",[0,24],"}\n.",[1],"fos-wl--expand-btn.",[1],"open \x3e .",[1],"icon{transform:rotate(180deg)}\n",],undefined,{path:"./train/pages/free-order-sharing/components/winning-list/index.wxss"});
}$gwx97_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_39 || [];
function gz$gwx97_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'free-bill-sharing-page'])
Z([a,[[7],[3,'count']]])
Z([[2,'?:'],[[7],[3,'activityPayed']],[1,'猛戳分享，提高免单率'],[1,'邀请好友助力']])
Z([[7],[3,'freeAmount']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[7],[3,'isInvitee']],[[2,'>'],[[7],[3,'currentInviteeNum']],[1,0]]],[[2,'<'],[[7],[3,'lotteryTime']],[[7],[3,'currentTime']]]],[[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]]])
Z([[7],[3,'orderAmountAfterFree']])
Z([[7],[3,'ticketInfo']])
Z([3,'page-container'])
Z([[7],[3,'activityPayed']])
Z([3,'handleInviteeReceiveAward'])
Z([3,'handlePageReload'])
Z([[7],[3,'countdownTime']])
Z([[7],[3,'currentInviteeNum']])
Z([[7],[3,'currentTime']])
Z([[7],[3,'formattedUserList']])
Z(z[3])
Z([[7],[3,'giveLevelList']])
Z([[7],[3,'initiatorDrawMultiple']])
Z([[7],[3,'initiatorInviteTag']])
Z([[7],[3,'initiatorNextLevel']])
Z([[7],[3,'inviteStatus']])
Z([[7],[3,'inviteUserList']])
Z([[7],[3,'isAbleToShowCountdown']])
Z([[7],[3,'isInvitee']])
Z([[7],[3,'lotteryTime']])
Z([[7],[3,'lotteryType']])
Z([[7],[3,'networkErrorMessage']])
Z([[7],[3,'subtitle']])
Z([[7],[3,'topLevelDesc']])
Z([[7],[3,'welfareInfo']])
Z([[7],[3,'previousWinningList']])
Z([[7],[3,'lotteryTimeYMD']])
Z([3,'meituan-train'])
Z([3,'meituan-train-image'])
Z([3,'https://p0.meituan.net/travelcube/50140db1e365497096f45b62d2aaa9e916189.png'])
Z([3,'modal-mask'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isShowRedEnvelopeModal']]],[[2,'!'],[[7],[3,'isShowAwardModal']]]],[[2,'!'],[[7],[3,'isShowFreeOrderModal']]]])
Z([3,'modal-content'])
Z([[2,'!'],[[7],[3,'isShowRedEnvelopeModal']]])
Z([3,'handleOpenRedEnvelope'])
Z([3,'modal-image'])
Z([3,'https://p0.meituan.net/travelcube/01cb2fbffe0df67e03701d7e81f8b054610935.png'])
Z([3,'red-envelope-title'])
Z([3,'助力成功'])
Z([3,'red-envelope-subtitle'])
Z([3,'惊喜奖励等着你'])
Z(z[37])
Z([[2,'!'],[[7],[3,'isShowAwardModal']]])
Z([3,'modal-info'])
Z([3,'modal-title'])
Z([3,'恭喜您获得'])
Z([3,'modal-subtitle'])
Z([a,[[2,'&&'],[[7],[3,'welfareInfo']],[[6],[[7],[3,'welfareInfo']],[3,'awardName']]]])
Z(z[29])
Z([3,'modal-award'])
Z([3,'modal-award-value'])
Z([a,[[2,'||'],[[6],[[7],[3,'welfareInfo']],[3,'awardValue']],[1,0]]])
Z([3,'modal-award-unit'])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'welfareInfo']],[3,'activityAwardTypeCode']],[[6],[[7],[3,'ACTIVITY_AWARD_TYPE']],[3,'COUPON']]],[1,'元'],[1,'个']]])
Z([[6],[[7],[3,'welfareInfo']],[3,'expireTimeYMD']])
Z([3,'modal-award-expiration'])
Z([a,[3,' 有效期至'],[[6],[[7],[3,'welfareInfo']],[3,'expireTimeYMD']],[3,' ']])
Z(z[40])
Z([[2,'||'],[[2,'!'],[[7],[3,'welfareInfo']]],[[2,'!=='],[[6],[[7],[3,'welfareInfo']],[3,'userAwardTypeCode']],[[6],[[7],[3,'USER_AWARD_TYPE']],[3,'NEW_CUSTOMER']]]])
Z([3,'https://p0.meituan.net/travelcube/63d08a66dd82c14110cbb1f4205b4753683625.png'])
Z(z[40])
Z([[2,'||'],[[2,'!'],[[7],[3,'welfareInfo']]],[[2,'!=='],[[6],[[7],[3,'welfareInfo']],[3,'userAwardTypeCode']],[[6],[[7],[3,'USER_AWARD_TYPE']],[3,'OLD_CUSTOMER']]]])
Z([3,'https://p0.meituan.net/travelcube/1a27131f65f16d206af89171f76ebfc3344031.png'])
Z(z[37])
Z([[2,'!'],[[7],[3,'isShowFreeOrderModal']]])
Z(z[40])
Z([3,'https://p0.meituan.net/travelcube/bd5051c6f044e0158b3fc074ddfea463698390.png'])
Z([3,'handleCloseModal'])
Z([3,'modal-close'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_39=true;
var x=['./train/pages/free-order-sharing/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_39_1()
var cD5=_n('view')
_rz(z,cD5,'class',0,e,s,gg)
var hE5=_n('view')
var oF5=_oz(z,1,e,s,gg)
_(hE5,oF5)
_(cD5,hE5)
var cG5=_mz(z,'ticket-info',['buttonText',2,'freeAmount',1,'hideButton',2,'orderAmountAfterFree',3,'ticketInfo',4],[],e,s,gg)
_(cD5,cG5)
var oH5=_n('view')
_rz(z,oH5,'class',7,e,s,gg)
var lI5=_mz(z,'operation-area',['activityPayed',8,'bind:invitee-award',1,'bind:reload',2,'countdownTime',3,'currentInviteeNum',4,'currentTime',5,'formattedUserList',6,'freeAmount',7,'giveLevelList',8,'initiatorDrawMultiple',9,'initiatorInviteTag',10,'initiatorNextLevel',11,'inviteStatus',12,'inviteUserList',13,'isAbleToShowCountdown',14,'isInvitee',15,'lotteryTime',16,'lotteryType',17,'networkErrorMessage',18,'subtitle',19,'topLevelDesc',20,'welfareInfo',21],[],e,s,gg)
_(oH5,lI5)
var aJ5=_mz(z,'winning-list',['list',30,'lotteryTimeYMD',1],[],e,s,gg)
_(oH5,aJ5)
var tK5=_n('participation-guide')
_(oH5,tK5)
var eL5=_n('activity-description')
_(oH5,eL5)
_(cD5,oH5)
var bM5=_n('view')
_rz(z,bM5,'class',32,e,s,gg)
var oN5=_mz(z,'image',['class',33,'src',1],[],e,s,gg)
_(bM5,oN5)
_(cD5,bM5)
var xO5=_mz(z,'view',['class',35,'hidden',1],[],e,s,gg)
var oP5=_mz(z,'view',['class',37,'hidden',1],[],e,s,gg)
var fQ5=_mz(z,'image',['bind:tap',39,'class',1,'src',2],[],e,s,gg)
_(oP5,fQ5)
var cR5=_n('view')
_rz(z,cR5,'class',42,e,s,gg)
var hS5=_oz(z,43,e,s,gg)
_(cR5,hS5)
_(oP5,cR5)
var oT5=_n('view')
_rz(z,oT5,'class',44,e,s,gg)
var cU5=_oz(z,45,e,s,gg)
_(oT5,cU5)
_(oP5,oT5)
_(xO5,oP5)
var oV5=_mz(z,'view',['class',46,'hidden',1],[],e,s,gg)
var aX5=_n('view')
_rz(z,aX5,'class',48,e,s,gg)
var tY5=_n('view')
_rz(z,tY5,'class',49,e,s,gg)
var eZ5=_oz(z,50,e,s,gg)
_(tY5,eZ5)
_(aX5,tY5)
var b15=_n('view')
_rz(z,b15,'class',51,e,s,gg)
var o25=_oz(z,52,e,s,gg)
_(b15,o25)
_(aX5,b15)
_(oV5,aX5)
var lW5=_v()
_(oV5,lW5)
if(_oz(z,53,e,s,gg)){lW5.wxVkey=1
var x35=_n('view')
_rz(z,x35,'class',54,e,s,gg)
var o45=_n('view')
_rz(z,o45,'class',55,e,s,gg)
var c65=_n('text')
var h75=_oz(z,56,e,s,gg)
_(c65,h75)
_(o45,c65)
var o85=_n('text')
_rz(z,o85,'class',57,e,s,gg)
var c95=_oz(z,58,e,s,gg)
_(o85,c95)
_(o45,o85)
var f55=_v()
_(o45,f55)
if(_oz(z,59,e,s,gg)){f55.wxVkey=1
var o05=_n('view')
_rz(z,o05,'class',60,e,s,gg)
var lA6=_oz(z,61,e,s,gg)
_(o05,lA6)
_(f55,o05)
}
f55.wxXCkey=1
_(x35,o45)
_(lW5,x35)
}
var aB6=_mz(z,'image',['class',62,'hidden',1,'src',2],[],e,s,gg)
_(oV5,aB6)
var tC6=_mz(z,'image',['class',65,'hidden',1,'src',2],[],e,s,gg)
_(oV5,tC6)
lW5.wxXCkey=1
_(xO5,oV5)
var eD6=_mz(z,'view',['class',68,'hidden',1],[],e,s,gg)
var bE6=_mz(z,'image',['class',70,'src',1],[],e,s,gg)
_(eD6,bE6)
_(xO5,eD6)
var oF6=_mz(z,'view',['bind:tap',72,'class',1],[],e,s,gg)
_(xO5,oF6)
_(cD5,xO5)
_(r,cD5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/free-order-sharing/index.wxml'] = [$gwx97_XC_39, './train/pages/free-order-sharing/index.wxml'];else __wxAppCode__['train/pages/free-order-sharing/index.wxml'] = $gwx97_XC_39( './train/pages/free-order-sharing/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/free-order-sharing/index.wxss'] = setCssToHead([".",[1],"free-bill-sharing-page{height:100%;overflow:hidden scroll;position:relative;width:100%}\n.",[1],"page-container{background:#fae0e4;border-radius:0 0 ",[0,42]," ",[0,42],";box-sizing:border-box;padding:",[0,18],"}\n.",[1],"meituan-train{display:flex;justify-content:center;padding:",[0,60]," 0 ",[0,122],";width:100%}\n.",[1],"meituan-train-image{height:",[0,86],";width:",[0,320],"}\n.",[1],"modal-mask{background:rgba(0,0,0,.6);height:100%;left:0;position:fixed;top:0;width:100%;z-index:11}\n.",[1],"modal-content{animation:train-fos-scale .5s;height:",[0,718],";margin-left:",[0,52],";margin-top:",[0,244],";position:relative;text-align:center;width:",[0,646],"}\n@keyframes train-fos-scale{0%{transform:scale(.1)}\n100%{transform:scale(1)}\n}.",[1],"modal-info{color:#fff;left:0;position:absolute;text-align:center;top:0;width:100%}\n.",[1],"modal-title{font-size:",[0,48],";font-weight:600;line-height:",[0,67],"}\n.",[1],"modal-subtitle{font-size:",[0,36],";line-height:",[0,50],";margin-top:",[0,12],"}\n.",[1],"modal-image{height:",[0,718],";width:",[0,646],"}\n.",[1],"modal-award{left:50%;position:absolute;text-align:center;top:",[0,184],";transform:translateX(-50%)}\n.",[1],"modal-award-value{color:#dd3239;font-size:",[0,140],";font-weight:700;height:",[0,196],";line-height:",[0,196],";position:relative;width:fit-content}\n.",[1],"modal-award-unit{bottom:",[0,32],";font-size:",[0,36],";font-weight:600;left:100%;line-height:",[0,50],";position:absolute}\n.",[1],"modal-award-expiration{bottom:",[0,-14],";color:#f54c49;font-size:",[0,22],";font-weight:400;left:50%;letter-spacing:",[0,-1.22],";line-height:",[0,30],";position:absolute;transform:translate3d(-50%,0,0);white-space:nowrap}\n.",[1],"modal-close{background-image:url(\x22https://p0.meituan.net/travelcube/0f3bee174c173d7e3b7b52e7b74f540c2932.png\x22);background-repeat:no-repeat;background-size:100%;height:",[0,78],";margin:",[0,10]," auto;width:",[0,78],"}\n.",[1],"red-envelope-title{font-size:",[0,54],";line-height:",[0,75],";top:",[0,96],"}\n.",[1],"red-envelope-subtitle,.",[1],"red-envelope-title{color:#fff;font-weight:600;left:50%;position:absolute;transform:translate3d(-50%,0,0)}\n.",[1],"red-envelope-subtitle{font-size:",[0,36],";line-height:",[0,50],";top:",[0,183],"}\n",],undefined,{path:"./train/pages/free-order-sharing/index.wxss"});
}$gwx97_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_40 || [];
function gz$gwx97_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clickItem'])
Z([3,'item-card'])
Z([3,'item-card-label'])
Z([a,[[7],[3,'label']]])
Z([3,'item-card-value'])
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]],[[2,'>'],[[6],[[7],[3,'studentList']],[3,'length']],[1,0]]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'studentList']])
Z(z[7])
Z([3,'slash'])
Z([a,[3,' '],[[7],[3,'item']],[3,' ']])
Z([3,'student-seat-type'])
Z([3,'学'])
Z(z[6])
Z(z[7])
Z([[7],[3,'list']])
Z(z[7])
Z(z[10])
Z([a,z[11][1],z[11][2],z[11][1]])
Z([3,'color-ccc'])
Z([3,'建议多选'])
Z([3,'item-card-arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_40=true;
var x=['./train/pages/grab-index/components/item-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_40_1()
var oH6=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var fI6=_n('view')
_rz(z,fI6,'class',2,e,s,gg)
var cJ6=_oz(z,3,e,s,gg)
_(fI6,cJ6)
_(oH6,fI6)
var hK6=_n('view')
_rz(z,hK6,'class',4,e,s,gg)
var oL6=_v()
_(hK6,oL6)
if(_oz(z,5,e,s,gg)){oL6.wxVkey=1
var cM6=_v()
_(oL6,cM6)
var oN6=function(aP6,lO6,tQ6,gg){
var bS6=_n('text')
_rz(z,bS6,'class',10,aP6,lO6,gg)
var oT6=_oz(z,11,aP6,lO6,gg)
_(bS6,oT6)
var xU6=_n('text')
_rz(z,xU6,'class',12,aP6,lO6,gg)
var oV6=_oz(z,13,aP6,lO6,gg)
_(xU6,oV6)
_(bS6,xU6)
_(tQ6,bS6)
return tQ6
}
cM6.wxXCkey=2
_2z(z,8,oN6,e,s,gg,cM6,'item','index','item')
var fW6=_v()
_(oL6,fW6)
var cX6=function(oZ6,hY6,c16,gg){
var l36=_n('text')
_rz(z,l36,'class',18,oZ6,hY6,gg)
var a46=_oz(z,19,oZ6,hY6,gg)
_(l36,a46)
_(c16,l36)
return c16
}
fW6.wxXCkey=2
_2z(z,16,cX6,e,s,gg,fW6,'item','index','item')
}
else{oL6.wxVkey=2
var t56=_n('text')
_rz(z,t56,'class',20,e,s,gg)
var e66=_oz(z,21,e,s,gg)
_(t56,e66)
_(oL6,t56)
}
oL6.wxXCkey=1
_(oH6,hK6)
var b76=_n('view')
_rz(z,b76,'class',22,e,s,gg)
_(oH6,b76)
_(r,oH6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-index/components/item-card/index.wxml'] = [$gwx97_XC_40, './train/pages/grab-index/components/item-card/index.wxml'];else __wxAppCode__['train/pages/grab-index/components/item-card/index.wxml'] = $gwx97_XC_40( './train/pages/grab-index/components/item-card/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-index/components/item-card/index.wxss'] = setCssToHead([".",[1],"item-card{color:#666;display:flex;font-size:",[0,30],";height:",[0,104],";line-height:",[0,104],";position:relative}\n.",[1],"item-card::after{border-bottom:1px solid #e6e6e6!important;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scale(.5);transform-origin:left bottom;width:200%}\n.",[1],"item-card .",[1],"item-card-label{color:grey;width:",[0,160],"}\n.",[1],"item-card .",[1],"item-card-value{-webkit-box-orient:vertical;-webkit-line-clamp:1;color:#333;display:-webkit-inline-box;flex:1;overflow:hidden;padding-right:",[0,20],";text-overflow:ellipsis}\n.",[1],"item-card .",[1],"item-card-value .",[1],"color-ccc{color:#ccc}\n.",[1],"item-card .",[1],"item-card-arrow{border-right:",[0,2]," solid #ccc;border-top:",[0,2]," solid #ccc;color:#ccc;height:",[0,16],";position:absolute;right:",[0,4],";top:",[0,44],";transform:rotate(45deg);width:",[0,16],"}\n.",[1],"item-card .",[1],"slash .",[1],"student-seat-type{border:",[0,1]," solid #ccc;border-radius:",[0,6],";color:#666;font-family:PingFang SC;font-size:",[0,20],";margin-left:",[0,-4],";margin-right:",[0,8],";padding:0 ",[0,4],";position:relative;top:",[0,-3],"}\n.",[1],"item-card .",[1],"slash:not(:last-child)::after{color:#ccc;content:\x22/\x22;font-size:15px}\n",],undefined,{path:"./train/pages/grab-index/components/item-card/index.wxss"});
}$gwx97_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_41 || [];
function gz$gwx97_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'select-station-container'])
Z([3,'title-container row-space-between'])
Z([3,'出发站'])
Z([3,'到达站'])
Z([3,'station-container row-space-between'])
Z([3,'selectFromStation'])
Z([a,[3,'station from-station '],[[2,'?:'],[[7],[3,'isSwaping']],[1,'from-station-transform'],[1,'']]])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'stations']],[3,'from']],[3,'name']],[1,'选择城市']]])
Z([3,'exchangeStation'])
Z([a,[3,'exchange-station '],[[2,'?:'],[[7],[3,'isSwaping']],[1,'exchange-station-rotate'],[1,'']]])
Z([3,'selectToStation'])
Z([a,[3,'station to-station '],[[2,'?:'],[[7],[3,'isSwaping']],[1,'to-station-transform'],[1,'']]])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'stations']],[3,'to']],[3,'name']],[1,'选择城市']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_41=true;
var x=['./train/pages/grab-index/components/select-station/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_41_1()
var x96=_n('view')
_rz(z,x96,'class',0,e,s,gg)
var o06=_n('view')
_rz(z,o06,'class',1,e,s,gg)
var fA7=_n('text')
var cB7=_oz(z,2,e,s,gg)
_(fA7,cB7)
_(o06,fA7)
var hC7=_n('text')
var oD7=_oz(z,3,e,s,gg)
_(hC7,oD7)
_(o06,hC7)
_(x96,o06)
var cE7=_n('view')
_rz(z,cE7,'class',4,e,s,gg)
var oF7=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var lG7=_oz(z,7,e,s,gg)
_(oF7,lG7)
_(cE7,oF7)
var aH7=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
_(cE7,aH7)
var tI7=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var eJ7=_oz(z,12,e,s,gg)
_(tI7,eJ7)
_(cE7,tI7)
_(x96,cE7)
_(r,x96)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-index/components/select-station/index.wxml'] = [$gwx97_XC_41, './train/pages/grab-index/components/select-station/index.wxml'];else __wxAppCode__['train/pages/grab-index/components/select-station/index.wxml'] = $gwx97_XC_41( './train/pages/grab-index/components/select-station/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-index/components/select-station/index.wxss'] = setCssToHead([".",[1],"row-space-between{display:flex;flex-direction:row;justify-content:space-between}\n.",[1],"select-station-container{padding-bottom:",[0,26],";position:relative}\n.",[1],"select-station-container::after{border-bottom:1px solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scale(.5);transform-origin:left bottom;width:200%}\n.",[1],"select-station-container .",[1],"title-container{color:#ccc;font-size:",[0,24],"}\n.",[1],"select-station-container .",[1],"station-container{color:#333;font-size:",[0,44],";margin-top:",[0,10],"}\n.",[1],"select-station-container .",[1],"station-container .",[1],"station{flex:1;line-height:",[0,64],";opacity:1;transition:all .25s ease-in-out}\n.",[1],"select-station-container .",[1],"station-container .",[1],"from-station{text-align:left}\n.",[1],"select-station-container .",[1],"station-container .",[1],"to-station{text-align:right}\n.",[1],"select-station-container .",[1],"station-container .",[1],"exchange-station{background-image:url(https://p1.meituan.net/codeman/30cb4f48772a035b244388b821ae54095551.png);background-size:contain;display:inline-block;height:",[0,64],";width:",[0,64],"}\n.",[1],"select-station-container .",[1],"station-container .",[1],"exchange-station-rotate{transform:rotate(180deg);transition:all .3s ease-in-out}\n.",[1],"select-station-container .",[1],"station-container .",[1],"from-station-transform{opacity:0;transform:translate(100%)}\n.",[1],"select-station-container .",[1],"station-container .",[1],"to-station-transform{opacity:0;transform:translate(-100%)}\n",],undefined,{path:"./train/pages/grab-index/components/select-station/index.wxss"});
}$gwx97_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_42 || [];
function gz$gwx97_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'banner'])
Z([3,'https://p0.meituan.net/travelcube/8df419cfa3dea37cfe1874552226383a48748.png'])
Z([3,'grab-container'])
Z([3,'info-card'])
Z([3,'exchangeStationHandler'])
Z([3,'selectStationHandler'])
Z([[7],[3,'stations']])
Z([3,'selectDateHandler'])
Z([3,'出发日期'])
Z([[6],[[7],[3,'setOutDate']],[3,'day']])
Z([3,'selectTrainHandler'])
Z([3,'抢票车次'])
Z([[7],[3,'selectedTrainCodes']])
Z([3,'selectSeatHandler'])
Z([3,'抢票坐席'])
Z([[7],[3,'adultSeatsSelected']])
Z([[7],[3,'studentSeatsSelected']])
Z([3,'next'])
Z(z[18])
Z([3,'下一步'])
Z([[2,'||'],[[7],[3,'grabTicketSuccessRate']],[[7],[3,'endTime']]])
Z([3,'grabticket-info'])
Z([[2,'&&'],[[7],[3,'grabTicketSuccessRate']],[[2,'>'],[[6],[[7],[3,'seatsSelected']],[3,'length']],[1,0]]])
Z([3,'success-rate-container'])
Z([3,' 抢票成功率： '])
Z([3,'success-rate'])
Z([a,[[7],[3,'grabTicketSuccessRate']]])
Z([[2,'&&'],[[7],[3,'endTime']],[[2,'>'],[[6],[[7],[3,'selectedTrainCodes']],[3,'length']],[1,0]]])
Z([3,'end-time'])
Z([a,[3,'抢票至：'],[[7],[3,'endTime']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_42=true;
var x=['./train/pages/grab-index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_42_1()
var oL7=_n('view')
_rz(z,oL7,'class',0,e,s,gg)
var xM7=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(oL7,xM7)
var oN7=_n('view')
_rz(z,oN7,'class',3,e,s,gg)
var fO7=_n('view')
_rz(z,fO7,'class',4,e,s,gg)
var hQ7=_mz(z,'select-station',['bind:exchangeStationHandler',5,'bind:selectStationHandler',1,'stations',2],[],e,s,gg)
_(fO7,hQ7)
var oR7=_mz(z,'item-card',['bind:selectItemHandler',8,'label',1,'list',2],[],e,s,gg)
_(fO7,oR7)
var cS7=_mz(z,'item-card',['bind:selectItemHandler',11,'label',1,'list',2],[],e,s,gg)
_(fO7,cS7)
var oT7=_mz(z,'item-card',['bind:selectItemHandler',14,'label',1,'list',2,'studentList',3],[],e,s,gg)
_(fO7,oT7)
var lU7=_mz(z,'view',['bindtap',18,'class',1],[],e,s,gg)
var aV7=_oz(z,20,e,s,gg)
_(lU7,aV7)
_(fO7,lU7)
var cP7=_v()
_(fO7,cP7)
if(_oz(z,21,e,s,gg)){cP7.wxVkey=1
var tW7=_n('view')
_rz(z,tW7,'class',22,e,s,gg)
var eX7=_v()
_(tW7,eX7)
if(_oz(z,23,e,s,gg)){eX7.wxVkey=1
var oZ7=_n('span')
_rz(z,oZ7,'class',24,e,s,gg)
var x17=_oz(z,25,e,s,gg)
_(oZ7,x17)
var o27=_n('span')
_rz(z,o27,'class',26,e,s,gg)
var f37=_oz(z,27,e,s,gg)
_(o27,f37)
_(oZ7,o27)
_(eX7,oZ7)
}
var bY7=_v()
_(tW7,bY7)
if(_oz(z,28,e,s,gg)){bY7.wxVkey=1
var c47=_n('span')
_rz(z,c47,'class',29,e,s,gg)
var h57=_oz(z,30,e,s,gg)
_(c47,h57)
_(bY7,c47)
}
eX7.wxXCkey=1
bY7.wxXCkey=1
_(cP7,tW7)
}
cP7.wxXCkey=1
_(oN7,fO7)
_(oL7,oN7)
_(r,oL7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-index/index.wxml'] = [$gwx97_XC_42, './train/pages/grab-index/index.wxml'];else __wxAppCode__['train/pages/grab-index/index.wxml'] = $gwx97_XC_42( './train/pages/grab-index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-index/index.wxss'] = setCssToHead([".",[1],"row-space-between{display:flex;flex-direction:row;justify-content:space-between}\n.",[1],"page{background:#f5f5f5;height:100%}\n.",[1],"page .",[1],"banner{height:",[0,330],";width:100%}\n.",[1],"page .",[1],"grab-container{position:absolute;top:",[0,240],";width:100%}\n.",[1],"page .",[1],"grab-container .",[1],"info-card{background:#fff;border-radius:",[0,16],";box-shadow:0 ",[0,10]," ",[0,30]," 0 hsla(0,0%,50%,.05);margin:0 ",[0,16],";padding:",[0,38]," ",[0,50]," ",[0,50],"}\n.",[1],"page .",[1],"grab-container .",[1],"info-card .",[1],"next{background-image:linear-gradient(90deg,#ffa333,#ff8f36);border-radius:",[0,8],";color:#fff;font-size:17px;height:",[0,100],";line-height:",[0,100],";margin-top:",[0,50],";text-align:center}\n.",[1],"page .",[1],"grab-container .",[1],"info-card .",[1],"next:active{opacity:.6}\n.",[1],"page .",[1],"grab-container .",[1],"info-card .",[1],"grabticket-info{color:#b3b3b3;font-size:",[0,24],";padding-bottom:",[0,24],";padding-top:",[0,30],"}\n.",[1],"page .",[1],"grab-container .",[1],"info-card .",[1],"grabticket-info .",[1],"success-rate-container{float:left}\n.",[1],"page .",[1],"grab-container .",[1],"info-card .",[1],"grabticket-info .",[1],"success-rate-container .",[1],"success-rate{color:#ff9a14}\n.",[1],"page .",[1],"grab-container .",[1],"info-card .",[1],"grabticket-info .",[1],"end-time{float:right}\n",],undefined,{path:"./train/pages/grab-index/index.wxss"});
}$gwx97_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_43 || [];
function gz$gwx97_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bottom-warper'])
Z([[2,'!'],[[7],[3,'toPayText']]])
Z([3,'pay-container'])
Z([a,[3,'padding-bottom: '],[[7],[3,'safeAreaHeight']],[3,'rpx;']])
Z([3,'addTrain'])
Z([3,'add-copy-train'])
Z([3,'margin-right: 0'])
Z([3,' 增加备选车次 '])
Z([[2,'!'],[[2,'!'],[[7],[3,'toPayText']]]])
Z([3,'pay-bar'])
Z([a,z[3][1],z[3][2],z[3][3]])
Z([3,'pay'])
Z([[7],[3,'show']])
Z([3,'pay-popup'])
Z([3,'handleClose'])
Z([3,'t-mask'])
Z([a,[3,'bottom: '],[[2,'+'],[[7],[3,'safeAreaHeight']],[1,114]],z[3][3]])
Z([3,'t-popup-container pay-detail'])
Z([a,z[16][1],[[2,'+'],[1,114],[[7],[3,'safeAreaHeight']]],[3,'rpx']])
Z([3,'index'])
Z([3,'item'])
Z([[2,'||'],[[7],[3,'list']],[[4],[[5]]]])
Z(z[19])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'label']],[[6],[[7],[3,'item']],[3,'text']]])
Z([3,'t-l-h_lr pay-detail-item'])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([3,'t-l-h pay-box'])
Z([3,'handleShowOrderDetail'])
Z([3,'t-l_auto t-l-h_lr t-l-v_c pay-left'])
Z([3,'t-l-h total'])
Z([3,'rbm'])
Z([3,'￥'])
Z([3,'total-label'])
Z([a,[[7],[3,'payPrice']]])
Z([[7],[3,'label']])
Z([3,'label'])
Z([a,[[7],[3,'label']]])
Z([[7],[3,'hasDetail']])
Z([[2,'?:'],[[7],[3,'show']],[1,'toggle-detail jt jt-up jt-down'],[1,'toggle-detail jt jt-up']])
Z([3,'明细'])
Z([3,'form-container'])
Z([3,'formSubmit'])
Z([[2,'?:'],[[7],[3,'buttonDisabled']],[1,'submit-btn disabled'],[1,'submit-btn']])
Z([3,'primary'])
Z([3,'去支付'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_43=true;
var x=['./train/pages/grab-order-status/components/bottom-warper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_43_1()
var c77=_n('view')
_rz(z,c77,'class',0,e,s,gg)
var o87=_v()
_(c77,o87)
if(_oz(z,1,e,s,gg)){o87.wxVkey=1
var a07=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var tA8=_mz(z,'view',['bindtap',4,'class',1,'style',2],[],e,s,gg)
var eB8=_oz(z,7,e,s,gg)
_(tA8,eB8)
_(a07,tA8)
_(o87,a07)
}
var l97=_v()
_(c77,l97)
if(_oz(z,8,e,s,gg)){l97.wxVkey=1
var bC8=_mz(z,'view',['class',9,'style',1],[],e,s,gg)
var oD8=_n('view')
_rz(z,oD8,'class',11,e,s,gg)
var xE8=_v()
_(oD8,xE8)
if(_oz(z,12,e,s,gg)){xE8.wxVkey=1
var oF8=_n('view')
_rz(z,oF8,'class',13,e,s,gg)
var fG8=_mz(z,'view',['bindtap',14,'class',1,'style',2],[],e,s,gg)
_(oF8,fG8)
var cH8=_mz(z,'view',['class',17,'style',1],[],e,s,gg)
var hI8=_v()
_(cH8,hI8)
var oJ8=function(oL8,cK8,lM8,gg){
var tO8=_v()
_(lM8,tO8)
if(_oz(z,23,oL8,cK8,gg)){tO8.wxVkey=1
var eP8=_n('view')
_rz(z,eP8,'class',24,oL8,cK8,gg)
var bQ8=_n('text')
var oR8=_oz(z,25,oL8,cK8,gg)
_(bQ8,oR8)
_(eP8,bQ8)
var xS8=_n('text')
var oT8=_oz(z,26,oL8,cK8,gg)
_(xS8,oT8)
_(eP8,xS8)
_(tO8,eP8)
}
tO8.wxXCkey=1
return lM8
}
hI8.wxXCkey=2
_2z(z,21,oJ8,e,s,gg,hI8,'item','index','index')
_(oF8,cH8)
_(xE8,oF8)
}
var fU8=_n('view')
_rz(z,fU8,'class',27,e,s,gg)
var cV8=_mz(z,'view',['bindtap',28,'class',1],[],e,s,gg)
var oX8=_n('view')
var oZ8=_n('view')
_rz(z,oZ8,'class',30,e,s,gg)
var l18=_n('text')
_rz(z,l18,'class',31,e,s,gg)
var a28=_oz(z,32,e,s,gg)
_(l18,a28)
_(oZ8,l18)
var t38=_n('text')
_rz(z,t38,'class',33,e,s,gg)
var e48=_oz(z,34,e,s,gg)
_(t38,e48)
_(oZ8,t38)
_(oX8,oZ8)
var cY8=_v()
_(oX8,cY8)
if(_oz(z,35,e,s,gg)){cY8.wxVkey=1
var b58=_n('view')
_rz(z,b58,'class',36,e,s,gg)
var o68=_oz(z,37,e,s,gg)
_(b58,o68)
_(cY8,b58)
}
cY8.wxXCkey=1
_(cV8,oX8)
var hW8=_v()
_(cV8,hW8)
if(_oz(z,38,e,s,gg)){hW8.wxVkey=1
var x78=_n('view')
_rz(z,x78,'class',39,e,s,gg)
var o88=_oz(z,40,e,s,gg)
_(x78,o88)
_(hW8,x78)
}
hW8.wxXCkey=1
_(fU8,cV8)
var f98=_n('view')
var c08=_n('form')
_rz(z,c08,'class',41,e,s,gg)
var hA9=_mz(z,'button',['bindtap',42,'class',1,'type',2],[],e,s,gg)
var oB9=_oz(z,45,e,s,gg)
_(hA9,oB9)
_(c08,hA9)
_(f98,c08)
_(fU8,f98)
_(oD8,fU8)
xE8.wxXCkey=1
_(bC8,oD8)
_(l97,bC8)
}
o87.wxXCkey=1
l97.wxXCkey=1
_(r,c77)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/bottom-warper/index.wxml'] = [$gwx97_XC_43, './train/pages/grab-order-status/components/bottom-warper/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/bottom-warper/index.wxml'] = $gwx97_XC_43( './train/pages/grab-order-status/components/bottom-warper/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-order-status/components/bottom-warper/index.wxss'] = setCssToHead([[2,"./train/scss/fonts/iconfont.wxss"],".",[1],"bottom-warper{bottom:0;position:fixed;width:100vw;z-index:103}\n.",[1],"pay-container{background-color:#fff;display:flex;justify-content:space-between;padding:",[0,20],";position:relative;text-align:center;z-index:4}\n.",[1],"pay-container .",[1],"add-copy-train{background:#ffd420;border-radius:",[0,8],";color:#333;flex:1;font-size:",[0,34],";line-height:",[0,82],";text-align:center}\n.",[1],"pay-container .",[1],"share{flex:1}\n.",[1],"pay-container .",[1],"btn{flex:1;font-size:",[0,34],";line-height:",[0,82],"}\n.",[1],"pay-container .",[1],"btn.",[1],"warning{background-image:linear-gradient(-90deg,#ffa333,#ff8f36);border-radius:",[0,6],";color:#fff}\n.",[1],"pay-container .",[1],"btn.",[1],"detail-money{background:#fff;color:#666;display:flex;font-size:",[0,30],"}\n.",[1],"pay-container .",[1],"btn.",[1],"detail-money .",[1],"money{flex:1;text-align:left}\n.",[1],"pay-container .",[1],"btn.",[1],"detail-money .",[1],"icon-container{width:",[0,28],"}\n.",[1],"pay-container .",[1],"btn.",[1],"detail-money .",[1],"iconfont{color:#b2b2b2;display:inline-block;font-size:",[0,28],";transform:rotate(270deg)}\n.",[1],"pay-container .",[1],"btn.",[1],"detail-money .",[1],"reverse-arrow{transform:rotate(90deg)}\n.",[1],"pay-bar{bottom:0;position:absolute;width:100%}\n.",[1],"pay-detail .",[1],"mask{height:100%;position:absolute;top:0;width:100%;z-index:3}\n.",[1],"pay-detail .",[1],"mask::after{background-color:rgba(0,0,0,.7);content:\x22\x22;display:block;height:100%;left:0;position:fixed;top:0;width:100%}\n.",[1],"pay-detail .",[1],"seat-mess-list{background-color:#fff;bottom:1rem;max-height:5rem;position:fixed;width:100%;z-index:3}\n.",[1],"pay-detail .",[1],"seat-mess-list wx-li{color:#999;display:-webkit-box;display:-ms-flexbox;display:flex;font-size:.3rem;padding:.4rem .24rem;position:relative}\n.",[1],"pay-detail .",[1],"seat-mess-list wx-li wx-div{flex:1;width:1rem}\n.",[1],"pay-detail .",[1],"seat-mess-list wx-li .",[1],"seat-type{text-align:left}\n.",[1],"pay-detail .",[1],"seat-mess-list wx-li .",[1],"price-type{text-align:right}\n.",[1],"pay-bar,.",[1],"pay-bar .",[1],"pay{background:#fff}\n.",[1],"pay-bar .",[1],"pay-box{align-items:center;background:#fff;box-sizing:border-box;display:flex;height:",[0,114],";justify-content:space-between;padding:",[0,12],";position:relative}\n.",[1],"pay-bar .",[1],"pay-box::after{border-top:",[0,2]," solid #e6e6e6;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n.",[1],"pay-bar .",[1],"pay-left{align-items:center;box-sizing:border-box;display:flex;flex:auto;justify-content:space-between;padding-right:",[0,24],"}\n.",[1],"pay-bar .",[1],"pay-left .",[1],"total{color:#ff6838;font-size:",[0,30],";vertical-align:text-bottom}\n.",[1],"pay-bar .",[1],"pay-left .",[1],"total .",[1],"rbm{line-height:",[0,30],";margin-top:",[0,20],"}\n.",[1],"pay-bar .",[1],"pay-left .",[1],"total .",[1],"total-label{font-size:",[0,54],";font-weight:700;line-height:",[0,54],"}\n.",[1],"pay-bar .",[1],"pay-left .",[1],"label{letter-spacing:0}\n.",[1],"pay-bar .",[1],"pay-left .",[1],"label,.",[1],"pay-bar .",[1],"pay-left .",[1],"toggle-detail{color:#999;font-size:",[0,24],"}\n.",[1],"pay-bar .",[1],"submit-btn{background-image:linear-gradient(180deg,#ffa333,#ff8f36);border-radius:",[0,6],";color:#fff;font-size:",[0,34],";height:",[0,90],";letter-spacing:0;line-height:",[0,90],";min-width:",[0,262],"}\n.",[1],"pay-bar .",[1],"submit-btn.",[1],"disabled{filter:grayscale(100%)}\n.",[1],"pay-bar .",[1],"pay-popup .",[1],"pay-detail{box-sizing:border-box;padding-left:",[0,12],";position:absolute;z-index:102}\n.",[1],"pay-bar .",[1],"pay-popup .",[1],"pay-detail .",[1],"pay-detail-item{box-sizing:border-box;height:",[0,92],";line-height:",[0,92],";padding-right:",[0,24],";position:relative}\n.",[1],"pay-bar .",[1],"pay-popup .",[1],"pay-detail .",[1],"pay-detail-item:not(:last-of-type)::after{border-bottom:",[0,2]," solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scaleY(.5) translateZ(0);transform-origin:left bottom;width:100%;z-index:10}\n.",[1],"pay-bar .",[1],"jt{box-sizing:border-box;padding-right:",[0,30],";position:relative}\n.",[1],"pay-bar .",[1],"jt-up::after{border-bottom:",[0,2]," solid #b2b2b2;border-right:",[0,2]," solid #b2b2b2;content:\x22\x22;display:block;height:",[0,12],";position:absolute;right:",[0,6],";top:50%;transform:translateY(-75%) rotate(-135deg);transform-origin:75% 75%;transition-duration:.3s;width:",[0,12],"}\n.",[1],"pay-bar .",[1],"jt-down::after{transform:translateY(-75%) rotate(45deg)}\n.",[1],"pay-bar .",[1],"t-l-h_lr{display:flex;justify-content:space-between}\n.",[1],"pay-bar .",[1],"t-popup-container{background-color:#fff;color:#333;display:flex;flex-direction:column;font-size:15px;overflow:hidden;z-index:102}\n.",[1],"pay-bar .",[1],"t-popup-container,.",[1],"t-mask{bottom:0;left:0;position:fixed;right:0}\n.",[1],"t-mask{background:rgba(0,0,0,.7);top:0;transition:all .3s ease;z-index:101}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/grab-order-status/components/bottom-warper/index.wxss:1:1657)",{path:"./train/pages/grab-order-status/components/bottom-warper/index.wxss"});
}$gwx97_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_44 || [];
function gz$gwx97_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'btn-container'])
Z([[7],[3,'continueText']])
Z([3,'continueOrder'])
Z([3,'button btn-continue'])
Z([3,'继续抢票'])
Z([[7],[3,'snapOrWait']])
Z([3,'buyBack'])
Z([3,'button'])
Z([3,'购买返程'])
Z([[7],[3,'cancelText']])
Z([3,'cancelOrder'])
Z(z[7])
Z([a,[[7],[3,'cancelText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_44=true;
var x=['./train/pages/grab-order-status/components/button-warper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_44_1()
var oD9=_n('view')
_rz(z,oD9,'class',0,e,s,gg)
var lE9=_v()
_(oD9,lE9)
if(_oz(z,1,e,s,gg)){lE9.wxVkey=1
var eH9=_mz(z,'button',['bindtap',2,'class',1],[],e,s,gg)
var bI9=_oz(z,4,e,s,gg)
_(eH9,bI9)
_(lE9,eH9)
}
var aF9=_v()
_(oD9,aF9)
if(_oz(z,5,e,s,gg)){aF9.wxVkey=1
var oJ9=_mz(z,'button',['bindtap',6,'class',1],[],e,s,gg)
var xK9=_oz(z,8,e,s,gg)
_(oJ9,xK9)
_(aF9,oJ9)
}
var tG9=_v()
_(oD9,tG9)
if(_oz(z,9,e,s,gg)){tG9.wxVkey=1
var oL9=_mz(z,'button',['bindtap',10,'class',1],[],e,s,gg)
var fM9=_oz(z,12,e,s,gg)
_(oL9,fM9)
_(tG9,oL9)
}
lE9.wxXCkey=1
aF9.wxXCkey=1
tG9.wxXCkey=1
_(r,oD9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/button-warper/index.wxml'] = [$gwx97_XC_44, './train/pages/grab-order-status/components/button-warper/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/button-warper/index.wxml'] = $gwx97_XC_44( './train/pages/grab-order-status/components/button-warper/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-order-status/components/button-warper/index.wxss'] = setCssToHead([".",[1],"btn-container{padding:0 ",[0,40]," ",[0,16],"}\n.",[1],"btn-container,.",[1],"btn-container .",[1],"button{background-color:#fff;position:relative}\n.",[1],"btn-container .",[1],"button{border-radius:",[0,8],";color:#4d4d4d;font-size:",[0,32],";letter-spacing:",[0,.1],";line-height:",[0,88],";margin-bottom:",[0,24],";text-align:center}\n.",[1],"btn-container .",[1],"button::after{border:",[0,2]," solid #d9d9d9;border-radius:",[0,16],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n@media (-webkit-min-device-pixel-ratio:1){.",[1],"btn-container .",[1],"button::after{border-width:",[0,4],"}\n}@media (-webkit-min-device-pixel-ratio:2){.",[1],"btn-container .",[1],"button::after{border-width:",[0,3],"}\n}@media (-webkit-min-device-pixel-ratio:3){.",[1],"btn-container .",[1],"button::after{border-width:",[0,1],"}\n}.",[1],"btn-container .",[1],"button.",[1],"btn-continue{color:#ff7710;margin-right:0}\n.",[1],"btn-container .",[1],"button.",[1],"btn-continue::after{border-color:#ff7710}\n",],undefined,{path:"./train/pages/grab-order-status/components/button-warper/index.wxss"});
}$gwx97_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_45 || [];
function gz$gwx97_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'openOrderStatus']])
Z([3,'candidate-container'])
Z([[2,'!'],[[7],[3,'candidateInfo']]])
Z([3,'candidate-not-open'])
Z([3,'left-text-container'])
Z([3,'title'])
Z([3,'官方候补通道'])
Z([3,'sub-text'])
Z([3,'官方排队出票，捡漏+候补成功率更高'])
Z([3,'handleClick'])
Z([3,'open-button'])
Z([3,' 去开启 '])
Z([[7],[3,'candidateInfo']])
Z([3,'candidate-opened'])
Z(z[5])
Z(z[6])
Z([3,'sub-text opened-describe'])
Z([3,'已开启'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_45=true;
var x=['./train/pages/grab-order-status/components/candidate-warper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_45_1()
var hO9=_v()
_(r,hO9)
if(_oz(z,0,e,s,gg)){hO9.wxVkey=1
var oP9=_n('view')
_rz(z,oP9,'class',1,e,s,gg)
var cQ9=_v()
_(oP9,cQ9)
if(_oz(z,2,e,s,gg)){cQ9.wxVkey=1
var lS9=_n('view')
_rz(z,lS9,'class',3,e,s,gg)
var aT9=_n('view')
_rz(z,aT9,'class',4,e,s,gg)
var tU9=_n('view')
_rz(z,tU9,'class',5,e,s,gg)
var eV9=_oz(z,6,e,s,gg)
_(tU9,eV9)
_(aT9,tU9)
var bW9=_n('view')
_rz(z,bW9,'class',7,e,s,gg)
var oX9=_oz(z,8,e,s,gg)
_(bW9,oX9)
_(aT9,bW9)
_(lS9,aT9)
var xY9=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var oZ9=_oz(z,11,e,s,gg)
_(xY9,oZ9)
_(lS9,xY9)
_(cQ9,lS9)
}
var oR9=_v()
_(oP9,oR9)
if(_oz(z,12,e,s,gg)){oR9.wxVkey=1
var f19=_n('view')
_rz(z,f19,'class',13,e,s,gg)
var c29=_n('view')
_rz(z,c29,'class',14,e,s,gg)
var h39=_oz(z,15,e,s,gg)
_(c29,h39)
_(f19,c29)
var o49=_n('view')
_rz(z,o49,'class',16,e,s,gg)
var c59=_oz(z,17,e,s,gg)
_(o49,c59)
_(f19,o49)
_(oR9,f19)
}
cQ9.wxXCkey=1
oR9.wxXCkey=1
_(hO9,oP9)
}
hO9.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/candidate-warper/index.wxml'] = [$gwx97_XC_45, './train/pages/grab-order-status/components/candidate-warper/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/candidate-warper/index.wxml'] = $gwx97_XC_45( './train/pages/grab-order-status/components/candidate-warper/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-order-status/components/candidate-warper/index.wxss'] = setCssToHead([".",[1],"candidate-container{background-color:#fff;margin-bottom:",[0,20],";padding:",[0,28]," ",[0,40],"}\n.",[1],"candidate-not-open{align-items:center;display:flex;flex-flow:row nowrap;justify-content:space-between}\n.",[1],"title{color:#333;font-family:PingFangSC-Medium;font-size:",[0,30],";height:",[0,42],";text-align:left}\n.",[1],"sub-text{color:#999;font-family:PingFangSC-Regular;font-size:",[0,24],";height:",[0,34],";margin-top:",[0,8],";text-align:left}\n.",[1],"opened-describe{color:#009659}\n.",[1],"open-button{border:",[0,2]," solid #ffa034;border-radius:",[0,8],";color:#ff8d3c;font-family:PingFangSC-Regular;font-size:",[0,28],";height:",[0,56],";letter-spacing:",[0,.08],";line-height:",[0,56],";text-align:center;width:",[0,162],"}\n",],undefined,{path:"./train/pages/grab-order-status/components/candidate-warper/index.wxss"});
}$gwx97_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_46 || [];
function gz$gwx97_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onShowModal'])
Z([3,'订单明细'])
Z([3,'scroll-box order-details'])
Z([[7],[3,'orderId']])
Z([3,'order-line'])
Z([[7],[3,'content']])
Z([1,false])
Z([3,'line'])
Z([[7],[3,'qorderId']])
Z([3,'qorder-line'])
Z([[7],[3,'qcontent']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_46=true;
var x=['./train/pages/grab-order-status/components/detail-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_46_1()
var l79=_n('view')
var a89=_mz(z,'preview-modal',['bind:onShowModal',0,'title',1],[],e,s,gg)
var t99=_n('view')
_rz(z,t99,'class',2,e,s,gg)
var e09=_v()
_(t99,e09)
if(_oz(z,3,e,s,gg)){e09.wxVkey=1
var oB0=_n('view')
_rz(z,oB0,'class',4,e,s,gg)
var xC0=_mz(z,'table-card',['content',5,'withSeparator',1],[],e,s,gg)
_(oB0,xC0)
_(e09,oB0)
}
var oD0=_n('view')
_rz(z,oD0,'class',7,e,s,gg)
_(t99,oD0)
var bA0=_v()
_(t99,bA0)
if(_oz(z,8,e,s,gg)){bA0.wxVkey=1
var fE0=_n('view')
_rz(z,fE0,'class',9,e,s,gg)
var cF0=_mz(z,'table-card',['content',10,'withSeparator',1],[],e,s,gg)
_(fE0,cF0)
_(bA0,fE0)
}
e09.wxXCkey=1
e09.wxXCkey=3
bA0.wxXCkey=1
bA0.wxXCkey=3
_(a89,t99)
_(l79,a89)
_(r,l79)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/detail-modal/index.wxml'] = [$gwx97_XC_46, './train/pages/grab-order-status/components/detail-modal/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/detail-modal/index.wxml'] = $gwx97_XC_46( './train/pages/grab-order-status/components/detail-modal/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-order-status/components/detail-modal/index.wxss'] = setCssToHead([".",[1],"order-details{background-color:#f5f5f5;height:100%;left:0;overflow-y:scroll;position:relative;top:0;width:100%;z-index:1000}\n.",[1],"order-details .",[1],"line{height:",[0,20],";width:100vw}\n.",[1],"order-line{position:relative}\n.",[1],"order-line::after,.",[1],"qorder-line::before{border-bottom:",[0,2]," solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scaleY(.5) translateZ(0);transform-origin:left bottom;width:100%;z-index:10}\n.",[1],"qorder-line{position:relative}\n.",[1],"qorder-line::after{border-top:",[0,2]," solid #e6e6e6;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n",],undefined,{path:"./train/pages/grab-order-status/components/detail-modal/index.wxss"});
}$gwx97_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_47 || [];
function gz$gwx97_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isShowSnappingupPackage']],[1,'titleInfo border-radius-top'],[1,'titleInfo']])
Z([[6],[[7],[3,'selectInfo']],[3,'refundTotalMoney']])
Z([3,'handleClick'])
Z([3,'refund'])
Z([3,'item'])
Z([3,'title'])
Z([3,'退款'])
Z([3,'infomation'])
Z([3,'您的订单有'])
Z([3,'money'])
Z([a,[[6],[[7],[3,'selectInfo']],[3,'refundTotalMoney']],[3,'元']])
Z(z[6])
Z([3,'detail-arrow'])
Z([3,'card'])
Z(z[4])
Z(z[5])
Z([3,'行程'])
Z(z[7])
Z([a,[[6],[[7],[3,'selectInfo']],[3,'fromTo']]])
Z(z[4])
Z(z[5])
Z([3,'日期'])
Z([3,'infomation max-length'])
Z([3,'index'])
Z(z[4])
Z([[6],[[7],[3,'selectInfo']],[3,'startDates']])
Z(z[23])
Z([3,'slash'])
Z([a,[[7],[3,'item']]])
Z(z[4])
Z(z[5])
Z([3,'乘客'])
Z(z[7])
Z(z[23])
Z(z[4])
Z([[6],[[7],[3,'selectInfo']],[3,'passengersData']])
Z(z[23])
Z([3,'passenger-name slash'])
Z([a,z[28][1]])
Z(z[4])
Z(z[5])
Z([3,'车次'])
Z([3,'infomation train-code max-length'])
Z(z[23])
Z(z[4])
Z([[6],[[7],[3,'selectInfo']],[3,'trainNo']])
Z(z[23])
Z(z[27])
Z([a,z[28][1]])
Z(z[4])
Z(z[5])
Z([3,'坐席'])
Z([3,'infomation seat-type max-length'])
Z(z[23])
Z(z[4])
Z([[6],[[7],[3,'selectInfo']],[3,'seats']])
Z(z[23])
Z(z[27])
Z([a,z[28][1]])
Z(z[4])
Z(z[5])
Z([3,'抢票号'])
Z(z[7])
Z([a,[[6],[[7],[3,'selectInfo']],[3,'qorderId']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_47=true;
var x=['./train/pages/grab-order-status/components/order-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_47_1()
var oH0=_n('view')
_rz(z,oH0,'class',0,e,s,gg)
var cI0=_v()
_(oH0,cI0)
if(_oz(z,1,e,s,gg)){cI0.wxVkey=1
var oJ0=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var lK0=_n('view')
_rz(z,lK0,'class',4,e,s,gg)
var aL0=_n('text')
_rz(z,aL0,'class',5,e,s,gg)
var tM0=_oz(z,6,e,s,gg)
_(aL0,tM0)
_(lK0,aL0)
var eN0=_n('view')
_rz(z,eN0,'class',7,e,s,gg)
var bO0=_n('text')
var oP0=_oz(z,8,e,s,gg)
_(bO0,oP0)
var xQ0=_n('text')
_rz(z,xQ0,'class',9,e,s,gg)
var oR0=_oz(z,10,e,s,gg)
_(xQ0,oR0)
_(bO0,xQ0)
var fS0=_oz(z,11,e,s,gg)
_(bO0,fS0)
_(eN0,bO0)
var cT0=_n('text')
_rz(z,cT0,'class',12,e,s,gg)
_(eN0,cT0)
_(lK0,eN0)
_(oJ0,lK0)
_(cI0,oJ0)
}
var hU0=_n('view')
_rz(z,hU0,'class',13,e,s,gg)
var oV0=_n('view')
_rz(z,oV0,'class',14,e,s,gg)
var cW0=_n('text')
_rz(z,cW0,'class',15,e,s,gg)
var oX0=_oz(z,16,e,s,gg)
_(cW0,oX0)
_(oV0,cW0)
var lY0=_n('view')
_rz(z,lY0,'class',17,e,s,gg)
var aZ0=_n('text')
var t10=_oz(z,18,e,s,gg)
_(aZ0,t10)
_(lY0,aZ0)
_(oV0,lY0)
_(hU0,oV0)
var e20=_n('view')
_rz(z,e20,'class',19,e,s,gg)
var b30=_n('text')
_rz(z,b30,'class',20,e,s,gg)
var o40=_oz(z,21,e,s,gg)
_(b30,o40)
_(e20,b30)
var x50=_n('view')
_rz(z,x50,'class',22,e,s,gg)
var o60=_v()
_(x50,o60)
var f70=function(h90,c80,o00,gg){
var oBAB=_n('text')
_rz(z,oBAB,'class',27,h90,c80,gg)
var lCAB=_oz(z,28,h90,c80,gg)
_(oBAB,lCAB)
_(o00,oBAB)
return o00
}
o60.wxXCkey=2
_2z(z,25,f70,e,s,gg,o60,'item','index','index')
_(e20,x50)
_(hU0,e20)
var aDAB=_n('view')
_rz(z,aDAB,'class',29,e,s,gg)
var tEAB=_n('text')
_rz(z,tEAB,'class',30,e,s,gg)
var eFAB=_oz(z,31,e,s,gg)
_(tEAB,eFAB)
_(aDAB,tEAB)
var bGAB=_n('view')
_rz(z,bGAB,'class',32,e,s,gg)
var oHAB=_v()
_(bGAB,oHAB)
var xIAB=function(fKAB,oJAB,cLAB,gg){
var oNAB=_n('text')
_rz(z,oNAB,'class',37,fKAB,oJAB,gg)
var cOAB=_oz(z,38,fKAB,oJAB,gg)
_(oNAB,cOAB)
_(cLAB,oNAB)
return cLAB
}
oHAB.wxXCkey=2
_2z(z,35,xIAB,e,s,gg,oHAB,'item','index','index')
_(aDAB,bGAB)
_(hU0,aDAB)
var oPAB=_n('view')
_rz(z,oPAB,'class',39,e,s,gg)
var lQAB=_n('text')
_rz(z,lQAB,'class',40,e,s,gg)
var aRAB=_oz(z,41,e,s,gg)
_(lQAB,aRAB)
_(oPAB,lQAB)
var tSAB=_n('view')
_rz(z,tSAB,'class',42,e,s,gg)
var eTAB=_v()
_(tSAB,eTAB)
var bUAB=function(xWAB,oVAB,oXAB,gg){
var cZAB=_n('text')
_rz(z,cZAB,'class',47,xWAB,oVAB,gg)
var h1AB=_oz(z,48,xWAB,oVAB,gg)
_(cZAB,h1AB)
_(oXAB,cZAB)
return oXAB
}
eTAB.wxXCkey=2
_2z(z,45,bUAB,e,s,gg,eTAB,'item','index','index')
_(oPAB,tSAB)
_(hU0,oPAB)
var o2AB=_n('view')
_rz(z,o2AB,'class',49,e,s,gg)
var c3AB=_n('text')
_rz(z,c3AB,'class',50,e,s,gg)
var o4AB=_oz(z,51,e,s,gg)
_(c3AB,o4AB)
_(o2AB,c3AB)
var l5AB=_n('view')
_rz(z,l5AB,'class',52,e,s,gg)
var a6AB=_v()
_(l5AB,a6AB)
var t7AB=function(b9AB,e8AB,o0AB,gg){
var oBBB=_n('text')
_rz(z,oBBB,'class',57,b9AB,e8AB,gg)
var fCBB=_oz(z,58,b9AB,e8AB,gg)
_(oBBB,fCBB)
_(o0AB,oBBB)
return o0AB
}
a6AB.wxXCkey=2
_2z(z,55,t7AB,e,s,gg,a6AB,'item','index','index')
_(o2AB,l5AB)
_(hU0,o2AB)
var cDBB=_n('view')
_rz(z,cDBB,'class',59,e,s,gg)
var hEBB=_n('text')
_rz(z,hEBB,'class',60,e,s,gg)
var oFBB=_oz(z,61,e,s,gg)
_(hEBB,oFBB)
_(cDBB,hEBB)
var cGBB=_n('view')
_rz(z,cGBB,'class',62,e,s,gg)
var oHBB=_n('text')
var lIBB=_oz(z,63,e,s,gg)
_(oHBB,lIBB)
_(cGBB,oHBB)
_(cDBB,cGBB)
_(hU0,cDBB)
_(oH0,hU0)
cI0.wxXCkey=1
_(r,oH0)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/order-info/index.wxml'] = [$gwx97_XC_47, './train/pages/grab-order-status/components/order-info/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/order-info/index.wxml'] = $gwx97_XC_47( './train/pages/grab-order-status/components/order-info/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-order-status/components/order-info/index.wxss'] = setCssToHead([[2,"./train/scss/fonts/iconfont.wxss"],".",[1],"titleInfo{background-color:#fff;border-radius:",[0,12]," ",[0,12]," 0 0;margin-top:",[0,-26],";position:relative}\n.",[1],"titleInfo .",[1],"detail-arrow{border-right:",[0,2]," solid #ccc;border-top:",[0,2]," solid #ccc;color:#999;content:\x22\x22;display:block;height:",[0,14],";position:absolute;right:",[0,30],";top:",[0,44],";transform:rotate(45deg);width:",[0,14],"}\n.",[1],"titleInfo .",[1],"title{color:#666;font-size:",[0,30],";margin-bottom:",[0,40],"}\n.",[1],"titleInfo .",[1],"font-import{font-weight:500}\n.",[1],"titleInfo .",[1],"item{display:flex}\n.",[1],"titleInfo .",[1],"item .",[1],"title{color:#999;width:",[0,120],"}\n.",[1],"titleInfo .",[1],"item .",[1],"infomation{color:#333;display:flex;flex:1;flex-wrap:wrap;width:",[0,500],"}\n.",[1],"titleInfo .",[1],"item .",[1],"infomation.",[1],"max-length{-webkit-line-clamp:3;-webkit-box-orient:vertical;display:-webkit-box;margin-bottom:",[0,40],";max-height:",[0,240],";overflow:hidden;position:relative;text-overflow:ellipsis;word-break:break-all}\n.",[1],"titleInfo .",[1],"item .",[1],"infomation wx-text{color:#333;font-size:",[0,30],"}\n.",[1],"titleInfo .",[1],"item .",[1],"infomation .",[1],"money{color:#ff9a14}\n.",[1],"titleInfo .",[1],"item .",[1],"infomation .",[1],"passenger-name{margin:0}\n.",[1],"titleInfo .",[1],"item .",[1],"infomation .",[1],"passenger-type{color:#999;font-size:",[0,24],";letter-spacing:0;margin:0 0 0 ",[0,12],"}\n.",[1],"titleInfo .",[1],"item .",[1],"infomation .",[1],"slash{display:inline-block;margin-bottom:",[0,8],"}\n.",[1],"titleInfo .",[1],"item .",[1],"infomation .",[1],"slash:not(:last-child)::after{color:#ccc;content:\x22/\x22;font-size:",[0,30],"}\n.",[1],"titleInfo .",[1],"item:last-child{margin-bottom:0}\n.",[1],"titleInfo .",[1],"card{font-size:",[0,30],";line-height:",[0,42],";padding:",[0,40]," ",[0,40]," 0}\n.",[1],"titleInfo .",[1],"refund{border-bottom:",[0,2]," solid #e6e6e6;font-size:",[0,30],";line-height:",[0,42],";padding:",[0,30]," ",[0,40],"}\n.",[1],"titleInfo .",[1],"refund .",[1],"item{height:",[0,42],"}\n.",[1],"border-radius-top{border-radius:0;margin-top:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/grab-order-status/components/order-info/index.wxss:1:878)",{path:"./train/pages/grab-order-status/components/order-info/index.wxss"});
}$gwx97_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_48 || [];
function gz$gwx97_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'preview-container'])
Z([[7],[3,'title']])
Z([3,'title'])
Z([a,[[7],[3,'title']]])
Z([3,'slot-container'])
Z([3,'onShowModal'])
Z([3,'order-detail-close'])
Z([3,'https://p0.meituan.net/travelcube/aa75ebb48c34e33f94a3e006a892b815507.png@46w_46h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_48=true;
var x=['./train/pages/grab-order-status/components/preview-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_48_1()
var tKBB=_n('view')
_rz(z,tKBB,'class',0,e,s,gg)
var eLBB=_v()
_(tKBB,eLBB)
if(_oz(z,1,e,s,gg)){eLBB.wxVkey=1
var bMBB=_n('text')
_rz(z,bMBB,'class',2,e,s,gg)
var oNBB=_oz(z,3,e,s,gg)
_(bMBB,oNBB)
_(eLBB,bMBB)
}
var xOBB=_n('view')
_rz(z,xOBB,'class',4,e,s,gg)
var oPBB=_n('slot')
_(xOBB,oPBB)
_(tKBB,xOBB)
var fQBB=_mz(z,'image',['bindtap',5,'class',1,'src',2],[],e,s,gg)
_(tKBB,fQBB)
eLBB.wxXCkey=1
_(r,tKBB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/preview-modal/index.wxml'] = [$gwx97_XC_48, './train/pages/grab-order-status/components/preview-modal/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/preview-modal/index.wxml'] = $gwx97_XC_48( './train/pages/grab-order-status/components/preview-modal/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-order-status/components/preview-modal/index.wxss'] = setCssToHead([".",[1],"preview-container{background:#f5f5f5;border-radius:",[0,32]," ",[0,32]," 0 0;height:100vh;position:fixed;top:0;width:100vw;z-index:9999}\n.",[1],"title{background-color:#fff;display:block;height:",[0,100],";line-height:",[0,100],";text-align:center}\n.",[1],"order-detail-close{bottom:",[0,96],";display:block;height:",[0,44],";left:50%;margin-left:",[0,-22],";position:fixed;width:",[0,44],";z-index:10000}\n",],undefined,{path:"./train/pages/grab-order-status/components/preview-modal/index.wxss"});
}$gwx97_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_49 || [];
function gz$gwx97_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'speed-warper'])
Z([3,'speed-container'])
Z([3,'speed-schedule'])
Z([3,'schedule-process-desc'])
Z([3,' 当前速度超过 '])
Z([3,'rate-import'])
Z([a,[[6],[[7],[3,'speedUpData']],[3,'exceed']],[3,'%']])
Z([3,'的用户 '])
Z([[7],[3,'isShowSnappingupPackage']])
Z([3,'schedule-process-bar'])
Z([3,'bar'])
Z([3,'bar-active'])
Z([a,[3,'width: '],[[7],[3,'activebarRate']],[3,'%']])
Z([[2,'>'],[[7],[3,'activebarRate']],[1,8]])
Z([3,'process-bar-tail'])
Z([3,'bar-level'])
Z([3,'i'])
Z([3,'level'])
Z([[6],[[7],[3,'speedUpData']],[3,'levels']])
Z([[2,'?:'],[[6],[[7],[3,'level']],[3,'isNowLevel']],[1,'now-level bar-level-item'],[1,'bar-level-item']])
Z([a,[3,'flex:'],[[6],[[7],[3,'level']],[3,'len']]])
Z([a,[[6],[[7],[3,'level']],[3,'name']]])
Z([3,'friend-speed'])
Z([3,'为您全力加速抢票中'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_49=true;
var x=['./train/pages/grab-order-status/components/speed-warper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_49_1()
var hSBB=_n('view')
_rz(z,hSBB,'class',0,e,s,gg)
var oTBB=_n('view')
_rz(z,oTBB,'class',1,e,s,gg)
var cUBB=_n('view')
_rz(z,cUBB,'class',2,e,s,gg)
var lWBB=_n('view')
_rz(z,lWBB,'class',3,e,s,gg)
var aXBB=_oz(z,4,e,s,gg)
_(lWBB,aXBB)
var tYBB=_n('text')
_rz(z,tYBB,'class',5,e,s,gg)
var eZBB=_oz(z,6,e,s,gg)
_(tYBB,eZBB)
_(lWBB,tYBB)
var b1BB=_oz(z,7,e,s,gg)
_(lWBB,b1BB)
_(cUBB,lWBB)
var oVBB=_v()
_(cUBB,oVBB)
if(_oz(z,8,e,s,gg)){oVBB.wxVkey=1
var o2BB=_n('view')
_rz(z,o2BB,'class',9,e,s,gg)
var x3BB=_n('view')
_rz(z,x3BB,'class',10,e,s,gg)
var o4BB=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var f5BB=_v()
_(o4BB,f5BB)
if(_oz(z,13,e,s,gg)){f5BB.wxVkey=1
var c6BB=_n('view')
_rz(z,c6BB,'class',14,e,s,gg)
_(f5BB,c6BB)
}
f5BB.wxXCkey=1
_(x3BB,o4BB)
_(o2BB,x3BB)
var h7BB=_n('view')
_rz(z,h7BB,'class',15,e,s,gg)
var o8BB=_v()
_(h7BB,o8BB)
var c9BB=function(lACB,o0BB,aBCB,gg){
var eDCB=_mz(z,'view',['class',19,'style',1],[],lACB,o0BB,gg)
var bECB=_oz(z,21,lACB,o0BB,gg)
_(eDCB,bECB)
_(aBCB,eDCB)
return aBCB
}
o8BB.wxXCkey=2
_2z(z,18,c9BB,e,s,gg,o8BB,'level','i','')
_(o2BB,h7BB)
_(oVBB,o2BB)
}
var oFCB=_n('view')
_rz(z,oFCB,'class',22,e,s,gg)
var xGCB=_n('view')
var oHCB=_oz(z,23,e,s,gg)
_(xGCB,oHCB)
_(oFCB,xGCB)
_(cUBB,oFCB)
oVBB.wxXCkey=1
_(oTBB,cUBB)
_(hSBB,oTBB)
_(r,hSBB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/speed-warper/index.wxml'] = [$gwx97_XC_49, './train/pages/grab-order-status/components/speed-warper/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/speed-warper/index.wxml'] = $gwx97_XC_49( './train/pages/grab-order-status/components/speed-warper/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-order-status/components/speed-warper/index.wxss'] = setCssToHead([".",[1],"speed-warper .",[1],"trace-tips{align-items:baseline;background-color:#fff;color:#999;display:flex;flex-flow:row;font-size:",[0,24],";height:",[0,76],";line-height:",[0,76],";margin-bottom:",[0,40],";padding-left:",[0,40],"}\n.",[1],"speed-warper .",[1],"speed-trace-info-icon{background-size:100% 100%;display:inline-block;height:",[0,24],";margin-right:",[0,12],";width:",[0,20],"}\n.",[1],"speed-warper .",[1],"speed-container{background:#fff;border-radius:",[0,12]," ",[0,12]," 0 0;margin:",[0,-26]," 0 ",[0,20],";position:relative;width:100%}\n.",[1],"speed-warper .",[1],"speed-container .",[1],"speed-schedule{position:relative;z-index:2}\n.",[1],"speed-warper .",[1],"speed-container .",[1],"schedule-process-desc{color:#666;font-size:",[0,26],";padding:",[0,28]," ",[0,40],"}\n.",[1],"speed-warper .",[1],"speed-container .",[1],"schedule-process-desc .",[1],"rate-import{color:#ff9a14;font-size:",[0,26],";font-weight:500;letter-spacing:",[0,.26],";line-height:",[0,72],"}\n.",[1],"speed-warper .",[1],"speed-container .",[1],"schedule-process-bar{margin-bottom:",[0,32],";padding:0 ",[0,40],"}\n.",[1],"speed-warper .",[1],"speed-container .",[1],"schedule-process-bar .",[1],"bar{background:#f7f7f7;border-radius:",[0,12],";box-shadow:inset 0 0 ",[0,4]," 0 hsla(0,0%,86%,.5);height:",[0,12],";width:",[0,670],"}\n.",[1],"speed-warper .",[1],"speed-container .",[1],"schedule-process-bar .",[1],"bar-active{background:linear-gradient(90deg,#ffd954,#ffac5d)!important;border-radius:",[0,12],";height:100%;position:relative}\n.",[1],"speed-warper .",[1],"speed-container .",[1],"schedule-process-bar .",[1],"bar-active .",[1],"process-bar-tail{background:linear-gradient(90deg,rgba(255,120,36,0) 0,#ff7824)!important;border-bottom-right-radius:",[0,12],";border-top-right-radius:",[0,12],";height:100%;position:absolute;right:0;width:",[0,60],"}\n.",[1],"speed-warper .",[1],"speed-container .",[1],"schedule-process-bar .",[1],"bar-level{color:#999;display:flex;font-size:",[0,24],";line-height:",[0,34],";margin-top:",[0,6],";position:relative;text-align:left}\n.",[1],"speed-warper .",[1],"speed-container .",[1],"schedule-process-bar .",[1],"bar-level .",[1],"now-level{color:#ff9a14}\n.",[1],"speed-warper .",[1],"speed-container .",[1],"schedule-process-bar .",[1],"bar-level-item{min-width:",[0,70],"}\n.",[1],"speed-warper .",[1],"speed-container .",[1],"schedule-process-bar .",[1],"bar-level-item:last-child{position:absolute;right:",[0,-30],"}\n.",[1],"speed-warper .",[1],"speed-container .",[1],"friend-speed{align-items:center;color:#666;display:flex;height:",[0,130],";justify-content:space-between;margin:",[0,2]," ",[0,40]," 0;position:relative}\n.",[1],"speed-warper .",[1],"speed-container .",[1],"friend-speed wx-span{font-size:",[0,30],"}\n.",[1],"speed-warper .",[1],"speed-container .",[1],"friend-speed-btn{background-color:#ff9a14;border:0;border-radius:",[0,8],";color:#fff;float:right;font-size:",[0,28],";height:",[0,56],";letter-spacing:",[0,.08],";line-height:",[0,56],";margin:",[0,-8]," 0 0;padding:0;text-align:center;width:",[0,162],"}\n.",[1],"speed-warper .",[1],"speed-container .",[1],"friend-speed::after,.",[1],"speed-warper .",[1],"speed-container .",[1],"friend-speed::before{border-bottom:",[0,2]," solid #e6e6e6;content:\x22\x22;left:",[0,-40],";position:absolute;top:0;transform:scale(.5) translateZ(0);transform-origin:left bottom;width:200vw;z-index:10}\n.",[1],"speed-warper .",[1],"speed-container .",[1],"friend-speed::after{bottom:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/grab-order-status/components/speed-warper/index.wxss:1:2153)",{path:"./train/pages/grab-order-status/components/speed-warper/index.wxss"});
}$gwx97_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_50 || [];
function gz$gwx97_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'detail-header'])
Z([[2,'==='],[[7],[3,'type']],[1,1]])
Z([3,'snapping'])
Z([3,'snapping-up-ticket-animation-panel-container'])
Z([3,'inner-container'])
Z([[7],[3,'isFromOrder']])
Z([3,'completed-task-container'])
Z([3,'icon-container'])
Z([3,'iconfont icon-Path'])
Z([3,'title big'])
Z([3,'提交成功'])
Z([3,'description big'])
Z([3,'我们将竭尽全力为您抢票！'])
Z([3,'animation-container'])
Z([3,'snapping-up-ticket-animation-container'])
Z([3,'outer-circle'])
Z([3,'halo'])
Z([3,'inner-circle'])
Z(z[4])
Z([a,[3,'font-size:'],[[7],[3,'countFontSize']],[3,'rem;']])
Z([a,[[7],[3,'count']]])
Z([3,'title'])
Z([a,[3,'我们已经为您抢票'],z[20][1],[3,'次啦']])
Z([[7],[3,'payFirst']])
Z([3,'description opactity-text'])
Z([[7],[3,'qDeadline']])
Z([a,[3,'抢票截止时间'],[[7],[3,'qDeadline']],[3,'，抢到后自动出票']])
Z(z[24])
Z(z[25])
Z([a,z[26][1],z[26][2],[3,'，您已使用微信代扣，请保证账户余额充足，抢到票或候补成功后自动扣款']])
Z([[2,'==='],[[7],[3,'type']],[1,2]])
Z([3,'subscribe bg-img'])
Z([3,'title opactity-text'])
Z([3,'距离开抢还剩'])
Z([[6],[[7],[3,'lastTime']],[3,'s']])
Z([3,'count-down'])
Z([3,'index'])
Z([3,'time'])
Z([[7],[3,'lastTime']])
Z([3,'display: inline-block'])
Z([[7],[3,'index']])
Z([3,'num'])
Z([a,[[6],[[7],[3,'time']],[3,'t']]])
Z([3,'unit'])
Z([a,[[6],[[7],[3,'time']],[3,'u']]])
Z([[7],[3,'isNight']])
Z([3,'account'])
Z([3,'account-text'])
Z([3,'请耐心等待'])
Z([3,'account-time'])
Z([3,'23:30至次日5:00期间支付的订单，将在次日5:00之后开抢，请耐心等待'])
Z(z[46])
Z(z[47])
Z([3,'开售后立即为您抢票'])
Z(z[49])
Z([a,[[7],[3,'startQTicket']],[3,'开售，截止抢票至'],[[7],[3,'deadlineTime']],[3,'，开售后立即为您抢票，成功率超高']])
Z([[2,'==='],[[7],[3,'codeType']],[1,'topay']])
Z([3,'to-pay'])
Z([3,'icon'])
Z([3,'iconfont icon-ttk_ticketbooking_pa'])
Z([3,'order-status'])
Z([3,'待支付'])
Z([[7],[3,'lastPayLimitTime']])
Z([3,'description'])
Z([a,[3,'请尽快支付，支付剩余时间 '],[[7],[3,'lastPayLimitTime']]])
Z([[2,'==='],[[7],[3,'codeType']],[1,'outDate']])
Z([3,'has-cancel'])
Z(z[58])
Z([3,'iconfont icon-qiangpiaoshibai'])
Z(z[60])
Z([3,'抢票失败'])
Z(z[24])
Z([3,'抢票时间已到期，任务自动停止'])
Z([[2,'==='],[[7],[3,'qorderStatusCode']],[1,50]])
Z([3,'other-status'])
Z(z[58])
Z(z[8])
Z(z[60])
Z([a,[[6],[[7],[3,'statusMessage']],[3,'message']]])
Z(z[24])
Z([a,[[6],[[7],[3,'statusMessage']],[3,'orderDescription']]])
Z(z[74])
Z(z[58])
Z(z[68])
Z(z[60])
Z([a,z[78][1]])
Z(z[24])
Z([a,z[80][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_50=true;
var x=['./train/pages/grab-order-status/components/status-header/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_50_1()
var cJCB=_n('view')
_rz(z,cJCB,'class',0,e,s,gg)
var hKCB=_v()
_(cJCB,hKCB)
if(_oz(z,1,e,s,gg)){hKCB.wxVkey=1
var oLCB=_n('view')
_rz(z,oLCB,'class',2,e,s,gg)
var cMCB=_n('view')
_rz(z,cMCB,'class',3,e,s,gg)
var oNCB=_n('view')
_rz(z,oNCB,'class',4,e,s,gg)
var lOCB=_v()
_(oNCB,lOCB)
if(_oz(z,5,e,s,gg)){lOCB.wxVkey=1
var aPCB=_n('view')
_rz(z,aPCB,'class',6,e,s,gg)
var tQCB=_n('view')
_rz(z,tQCB,'class',7,e,s,gg)
var eRCB=_n('text')
_rz(z,eRCB,'class',8,e,s,gg)
_(tQCB,eRCB)
_(aPCB,tQCB)
var bSCB=_n('view')
_rz(z,bSCB,'class',9,e,s,gg)
var oTCB=_oz(z,10,e,s,gg)
_(bSCB,oTCB)
_(aPCB,bSCB)
var xUCB=_n('view')
_rz(z,xUCB,'class',11,e,s,gg)
var oVCB=_oz(z,12,e,s,gg)
_(xUCB,oVCB)
_(aPCB,xUCB)
_(lOCB,aPCB)
}
var fWCB=_n('view')
_rz(z,fWCB,'class',13,e,s,gg)
var hYCB=_n('view')
_rz(z,hYCB,'class',14,e,s,gg)
var oZCB=_n('view')
_rz(z,oZCB,'class',15,e,s,gg)
var c1CB=_n('view')
_rz(z,c1CB,'class',16,e,s,gg)
_(oZCB,c1CB)
var o2CB=_n('view')
_rz(z,o2CB,'class',17,e,s,gg)
_(oZCB,o2CB)
var l3CB=_mz(z,'view',['class',18,'style',1],[],e,s,gg)
var a4CB=_oz(z,20,e,s,gg)
_(l3CB,a4CB)
_(oZCB,l3CB)
_(hYCB,oZCB)
_(fWCB,hYCB)
var t5CB=_n('view')
_rz(z,t5CB,'class',21,e,s,gg)
var e6CB=_oz(z,22,e,s,gg)
_(t5CB,e6CB)
_(fWCB,t5CB)
var cXCB=_v()
_(fWCB,cXCB)
if(_oz(z,23,e,s,gg)){cXCB.wxVkey=1
var b7CB=_n('view')
_rz(z,b7CB,'class',24,e,s,gg)
var o8CB=_oz(z,26,e,s,gg)
_(b7CB,o8CB)
_(cXCB,b7CB)
}
else{cXCB.wxVkey=2
var x9CB=_n('view')
_rz(z,x9CB,'class',27,e,s,gg)
var o0CB=_oz(z,29,e,s,gg)
_(x9CB,o0CB)
_(cXCB,x9CB)
}
cXCB.wxXCkey=1
_(oNCB,fWCB)
lOCB.wxXCkey=1
_(cMCB,oNCB)
_(oLCB,cMCB)
_(hKCB,oLCB)
}
else if(_oz(z,30,e,s,gg)){hKCB.wxVkey=2
var fADB=_n('view')
_rz(z,fADB,'class',31,e,s,gg)
var oDDB=_n('view')
_rz(z,oDDB,'class',32,e,s,gg)
var cEDB=_oz(z,33,e,s,gg)
_(oDDB,cEDB)
_(fADB,oDDB)
var cBDB=_v()
_(fADB,cBDB)
if(_oz(z,34,e,s,gg)){cBDB.wxVkey=1
var oFDB=_n('view')
_rz(z,oFDB,'class',35,e,s,gg)
var lGDB=_v()
_(oFDB,lGDB)
var aHDB=function(eJDB,tIDB,bKDB,gg){
var xMDB=_n('view')
_rz(z,xMDB,'style',39,eJDB,tIDB,gg)
var oNDB=_n('text')
_rz(z,oNDB,'class',41,eJDB,tIDB,gg)
var fODB=_oz(z,42,eJDB,tIDB,gg)
_(oNDB,fODB)
_(xMDB,oNDB)
var cPDB=_n('text')
_rz(z,cPDB,'class',43,eJDB,tIDB,gg)
var hQDB=_oz(z,44,eJDB,tIDB,gg)
_(cPDB,hQDB)
_(xMDB,cPDB)
_(bKDB,xMDB)
return bKDB
}
lGDB.wxXCkey=2
_2z(z,38,aHDB,e,s,gg,lGDB,'time','index','')
_(cBDB,oFDB)
}
var hCDB=_v()
_(fADB,hCDB)
if(_oz(z,45,e,s,gg)){hCDB.wxVkey=1
var oRDB=_n('view')
_rz(z,oRDB,'class',46,e,s,gg)
var cSDB=_n('view')
_rz(z,cSDB,'class',47,e,s,gg)
var oTDB=_oz(z,48,e,s,gg)
_(cSDB,oTDB)
_(oRDB,cSDB)
var lUDB=_n('view')
_rz(z,lUDB,'class',49,e,s,gg)
var aVDB=_oz(z,50,e,s,gg)
_(lUDB,aVDB)
_(oRDB,lUDB)
_(hCDB,oRDB)
}
else{hCDB.wxVkey=2
var tWDB=_n('view')
_rz(z,tWDB,'class',51,e,s,gg)
var eXDB=_n('view')
_rz(z,eXDB,'class',52,e,s,gg)
var bYDB=_oz(z,53,e,s,gg)
_(eXDB,bYDB)
_(tWDB,eXDB)
var oZDB=_n('view')
_rz(z,oZDB,'class',54,e,s,gg)
var x1DB=_oz(z,55,e,s,gg)
_(oZDB,x1DB)
_(tWDB,oZDB)
_(hCDB,tWDB)
}
cBDB.wxXCkey=1
hCDB.wxXCkey=1
_(hKCB,fADB)
}
else if(_oz(z,56,e,s,gg)){hKCB.wxVkey=3
var o2DB=_n('view')
_rz(z,o2DB,'class',57,e,s,gg)
var c4DB=_n('view')
_rz(z,c4DB,'class',58,e,s,gg)
var h5DB=_n('text')
_rz(z,h5DB,'class',59,e,s,gg)
_(c4DB,h5DB)
_(o2DB,c4DB)
var o6DB=_n('view')
_rz(z,o6DB,'class',60,e,s,gg)
var c7DB=_oz(z,61,e,s,gg)
_(o6DB,c7DB)
_(o2DB,o6DB)
var f3DB=_v()
_(o2DB,f3DB)
if(_oz(z,62,e,s,gg)){f3DB.wxVkey=1
var o8DB=_n('view')
_rz(z,o8DB,'class',63,e,s,gg)
var l9DB=_oz(z,64,e,s,gg)
_(o8DB,l9DB)
_(f3DB,o8DB)
}
f3DB.wxXCkey=1
_(hKCB,o2DB)
}
else if(_oz(z,65,e,s,gg)){hKCB.wxVkey=4
var a0DB=_n('view')
_rz(z,a0DB,'class',66,e,s,gg)
var tAEB=_n('view')
_rz(z,tAEB,'class',67,e,s,gg)
var eBEB=_n('text')
_rz(z,eBEB,'class',68,e,s,gg)
_(tAEB,eBEB)
_(a0DB,tAEB)
var bCEB=_n('view')
_rz(z,bCEB,'class',69,e,s,gg)
var oDEB=_oz(z,70,e,s,gg)
_(bCEB,oDEB)
_(a0DB,bCEB)
var xEEB=_n('view')
_rz(z,xEEB,'class',71,e,s,gg)
var oFEB=_oz(z,72,e,s,gg)
_(xEEB,oFEB)
_(a0DB,xEEB)
_(hKCB,a0DB)
}
else if(_oz(z,73,e,s,gg)){hKCB.wxVkey=5
var fGEB=_n('view')
_rz(z,fGEB,'class',74,e,s,gg)
var cHEB=_n('view')
_rz(z,cHEB,'class',75,e,s,gg)
var hIEB=_n('text')
_rz(z,hIEB,'class',76,e,s,gg)
_(cHEB,hIEB)
_(fGEB,cHEB)
var oJEB=_n('view')
_rz(z,oJEB,'class',77,e,s,gg)
var cKEB=_oz(z,78,e,s,gg)
_(oJEB,cKEB)
_(fGEB,oJEB)
var oLEB=_n('view')
_rz(z,oLEB,'class',79,e,s,gg)
var lMEB=_oz(z,80,e,s,gg)
_(oLEB,lMEB)
_(fGEB,oLEB)
_(hKCB,fGEB)
}
else{hKCB.wxVkey=6
var aNEB=_n('view')
_rz(z,aNEB,'class',81,e,s,gg)
var tOEB=_n('view')
_rz(z,tOEB,'class',82,e,s,gg)
var ePEB=_n('text')
_rz(z,ePEB,'class',83,e,s,gg)
_(tOEB,ePEB)
_(aNEB,tOEB)
var bQEB=_n('view')
_rz(z,bQEB,'class',84,e,s,gg)
var oREB=_oz(z,85,e,s,gg)
_(bQEB,oREB)
_(aNEB,bQEB)
var xSEB=_n('view')
_rz(z,xSEB,'class',86,e,s,gg)
var oTEB=_oz(z,87,e,s,gg)
_(xSEB,oTEB)
_(aNEB,xSEB)
_(hKCB,aNEB)
}
hKCB.wxXCkey=1
_(r,cJCB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/status-header/index.wxml'] = [$gwx97_XC_50, './train/pages/grab-order-status/components/status-header/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/status-header/index.wxml'] = $gwx97_XC_50( './train/pages/grab-order-status/components/status-header/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-order-status/components/status-header/index.wxss'] = setCssToHead([[2,"./train/scss/fonts/iconfont.wxss"],".",[1],"detail-header{background-color:#ffd420;color:#000;font-size:",[0,26],";line-height:",[0,36],";position:relative;text-align:center;width:100%}\n.",[1],"detail-header .",[1],"order-status{font-size:",[0,44],";font-weight:500;line-height:",[0,60],";margin-top:",[0,20],"}\n.",[1],"detail-header .",[1],"description{font-size:",[0,26],";line-height:",[0,36],";margin:",[0,8]," ",[0,40]," 0}\n.",[1],"detail-header .",[1],"description.",[1],"opactity-text{opacity:.7}\n.",[1],"detail-header .",[1],"snapping{padding-top:0;position:relative}\n.",[1],"detail-header .",[1],"snapping .",[1],"title{font-size:",[0,30],";line-height:",[0,42],";margin-bottom:",[0,12],";margin-top:",[0,24],"}\n.",[1],"detail-header .",[1],"snapping .",[1],"title.",[1],"big{font-size:",[0,50],";margin-top:0}\n.",[1],"detail-header .",[1],"snapping .",[1],"description.",[1],"big{font-size:",[0,36],";margin-top:",[0,36],"}\n.",[1],"detail-header .",[1],"subscribe{padding-bottom:",[0,64],";padding-top:",[0,24],"}\n.",[1],"detail-header .",[1],"subscribe .",[1],"title{background:hsla(0,0%,100%,.1);border-radius:",[0,200],";font-size:",[0,24],";height:",[0,38],";letter-spacing:",[0,2],";margin:0 auto ",[0,12],";opacity:.6;width:",[0,194],"}\n.",[1],"detail-header .",[1],"subscribe .",[1],"count-down{font-size:",[0,80],";line-height:",[0,98],"}\n.",[1],"detail-header .",[1],"subscribe .",[1],"count-down .",[1],"num{font-weight:500;margin-right:",[0,4],"}\n.",[1],"detail-header .",[1],"subscribe .",[1],"count-down .",[1],"unit{font-size:",[0,28],";font-weight:700;letter-spacing:",[0,4],";margin-right:",[0,20],";opacity:.8}\n.",[1],"detail-header .",[1],"subscribe .",[1],"startEndTime{color:#fff;float:left;font-size:",[0,24],";margin-left:",[0,30],";opacity:.5;text-align:left}\n.",[1],"detail-header .",[1],"subscribe .",[1],"account{margin-top:",[0,38],"}\n.",[1],"detail-header .",[1],"subscribe .",[1],"account .",[1],"account-text{font-size:",[0,30],";letter-spacing:",[0,1.24],"}\n.",[1],"detail-header .",[1],"subscribe .",[1],"account .",[1],"account-time{font-size:",[0,26],";letter-spacing:0;margin:",[0,8]," ",[0,40]," 0;opacity:.7}\n.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container{overflow:hidden;position:relative;width:100%}\n.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container \x3e .",[1],"inner-container{height:100%;position:relative;width:200%}\n.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container \x3e .",[1],"inner-container \x3e .",[1],"completed-task-container{animation:box 1s linear 2s 1 forwards;float:left;height:100%;margin-top:",[0,40],";position:relative;width:50%}\n.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container \x3e .",[1],"inner-container \x3e .",[1],"completed-task-container \x3e .",[1],"title{font-size:",[0,44],";line-height:",[0,60],";margin-bottom:",[0,8],";margin-top:",[0,20],"}\n.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container \x3e .",[1],"inner-container \x3e .",[1],"completed-task-container \x3e .",[1],"description{font-size:",[0,26],";line-height:",[0,36],";margin-bottom:",[0,66],";opacity:.7;padding:0 ",[0,20],";text-align:center}\n@keyframes box{0%{transform:translateX(0)}\n50%{transform:translateX(-50%)}\n100%{transform:translateX(-100%)}\n}.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container \x3e .",[1],"inner-container .",[1],"animate{animation:box 1s linear 2s 1 forwards}\n.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container \x3e .",[1],"inner-container \x3e .",[1],"animation-container{float:left;height:100%;position:relative;width:50%}\n.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container \x3e .",[1],"inner-container \x3e .",[1],"animation-container \x3e .",[1],"title{font-size:",[0,30],";line-height:",[0,42],";margin-bottom:",[0,8],";margin-top:",[0,20],"}\n.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container \x3e .",[1],"inner-container \x3e .",[1],"animation-container \x3e .",[1],"description{font-size:",[0,26],";line-height:",[0,36],";margin:0 ",[0,40]," ",[0,66],";opacity:.7;text-align:center}\n@keyframes halo{0%{transform:scale(1)}\n100%{transform:scale(2)}\n}@keyframes inner{0%{transform:rotate(0)}\n100%{transform:rotate(1turn)}\n}.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container \x3e .",[1],"inner-container \x3e .",[1],"animation-container .",[1],"snapping-up-ticket-animation-container{height:",[0,222],";position:relative;width:100%}\n.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container \x3e .",[1],"inner-container \x3e .",[1],"animation-container .",[1],"snapping-up-ticket-animation-container \x3e .",[1],"outer-circle{border:",[0,2]," solid hsla(0,0%,100%,.15);border-radius:50%;box-sizing:border-box;height:",[0,220],";margin:0 auto;overflow:hidden;position:relative;top:",[0,2],";width:",[0,220],";z-index:2}\n.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container \x3e .",[1],"inner-container \x3e .",[1],"animation-container .",[1],"snapping-up-ticket-animation-container \x3e .",[1],"outer-circle \x3e .",[1],"halo{animation:halo 3s linear 0s infinite;border:",[0,10]," solid #ffad04;border-radius:50%;box-sizing:border-box;height:",[0,160],";left:50%;margin-left:",[0,-80],";margin-top:",[0,-80],";position:absolute;top:50%;transform-origin:50% 50%;width:",[0,160],";z-index:1}\n.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container \x3e .",[1],"inner-container \x3e .",[1],"animation-container .",[1],"snapping-up-ticket-animation-container \x3e .",[1],"outer-circle \x3e .",[1],"inner-circle{animation:inner 1.5s linear 0s infinite;background:hsla(0,0%,100%,.25);background-image:linear-gradient(90deg,#ffad04,#ffc70e);border-radius:50%;box-shadow:inset ",[0,8]," 0 ",[0,20]," 0 rgba(175,32,0,.18);box-sizing:border-box;height:",[0,180],";left:50%;margin-left:",[0,-90],";margin-top:",[0,-90],";position:absolute;top:50%;transform-origin:50% 50%;width:",[0,180],"}\n.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container \x3e .",[1],"inner-container \x3e .",[1],"animation-container .",[1],"snapping-up-ticket-animation-container \x3e .",[1],"outer-circle \x3e .",[1],"inner-container{border-radius:50%;box-sizing:border-box;color:#fff;height:",[0,172],";left:50%;line-height:",[0,180],";margin-left:",[0,-86],";margin-top:",[0,-86],";position:absolute;text-align:center;text-shadow:0 ",[0,4]," ",[0,6]," rgba(229,125,0,.3);top:50%;width:",[0,172],"}\n.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container \x3e .",[1],"no-completed-task-transition{transform:translateX(-50%)}\n.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container .",[1],"icon-container{background-image:linear-gradient(90deg,#ffad04,#ffc70e);border-radius:50%;color:#fff;display:inline-block;height:",[0,112],";line-height:",[0,112],";margin-bottom:",[0,20],";margin-top:",[0,24],";width:",[0,112],"}\n.",[1],"detail-header .",[1],"snapping-up-ticket-animation-panel-container .",[1],"icon-container .",[1],"iconfont{font-size:",[0,60],"}\n.",[1],"has-cancel,.",[1],"other-status,.",[1],"to-pay{padding:",[0,24]," 0 ",[0,72],"}\n.",[1],"has-cancel .",[1],"icon,.",[1],"other-status .",[1],"icon,.",[1],"to-pay .",[1],"icon{background-color:#ffd420;border-radius:50%;height:",[0,112],";line-height:",[0,112],";margin:0 auto;width:",[0,112],"}\n.",[1],"has-cancel .",[1],"iconfont,.",[1],"other-status .",[1],"iconfont,.",[1],"to-pay .",[1],"iconfont{color:#fff;font-size:",[0,50],"}\n",],undefined,{path:"./train/pages/grab-order-status/components/status-header/index.wxss"});
}$gwx97_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_51 || [];
function gz$gwx97_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-detail'])
Z([3,'title'])
Z([a,[[6],[[6],[[7],[3,'content']],[3,'header']],[3,'title']]])
Z([[6],[[6],[[7],[3,'content']],[3,'header']],[3,'list']])
Z([3,'detail'])
Z([3,'padding: 3px 0 14px 0;'])
Z([3,'i'])
Z([3,'v'])
Z(z[3])
Z(z[6])
Z([[2,'?:'],[[2,'>'],[[6],[[6],[[6],[[7],[3,'content']],[3,'header']],[3,'list']],[3,'length']],[1,1]],[1,'item-center detail-item'],[1,'detail-item']])
Z([3,'padding: 0;padding-top: 12px;'])
Z([3,'item-label'])
Z([a,[[6],[[7],[3,'v']],[3,'label']]])
Z([3,'item-text'])
Z([a,[[6],[[7],[3,'v']],[3,'text']]])
Z([[2,'&&'],[[6],[[7],[3,'content']],[3,'list']],[[6],[[6],[[7],[3,'content']],[3,'list']],[3,'length']]])
Z([3,'detail list'])
Z(z[6])
Z(z[7])
Z([[6],[[7],[3,'content']],[3,'list']])
Z(z[6])
Z([[2,'&&'],[[6],[[7],[3,'v']],[3,'text']],[[2,'>'],[[6],[[6],[[7],[3,'v']],[3,'text']],[3,'length']],[1,0]]])
Z([3,'detail-item'])
Z(z[12])
Z([a,z[13][1]])
Z([[2,'==='],[[6],[[7],[3,'v']],[3,'type']],[1,'string']])
Z(z[14])
Z([a,[3,' '],z[15][1],[3,' ']])
Z([[2,'!=='],[[6],[[7],[3,'v']],[3,'type']],[1,'string']])
Z(z[14])
Z([3,'_index'])
Z([3,'item'])
Z([[6],[[7],[3,'v']],[3,'text']])
Z(z[31])
Z([[2,'?:'],[[7],[3,'withSeparator']],[1,'slash separator'],[1,'slash']])
Z([a,[[7],[3,'item']]])
Z([[2,'&&'],[[6],[[7],[3,'content']],[3,'footer']],[[6],[[6],[[7],[3,'content']],[3,'footer']],[3,'label']]])
Z([3,'detail big'])
Z([3,'detail-item footer'])
Z(z[12])
Z([a,[[6],[[6],[[7],[3,'content']],[3,'footer']],[3,'label']]])
Z(z[14])
Z([a,[[6],[[6],[[7],[3,'content']],[3,'footer']],[3,'text']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_51=true;
var x=['./train/pages/grab-order-status/components/table-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_51_1()
var cVEB=_n('view')
_rz(z,cVEB,'class',0,e,s,gg)
var oZEB=_n('view')
_rz(z,oZEB,'class',1,e,s,gg)
var l1EB=_oz(z,2,e,s,gg)
_(oZEB,l1EB)
_(cVEB,oZEB)
var hWEB=_v()
_(cVEB,hWEB)
if(_oz(z,3,e,s,gg)){hWEB.wxVkey=1
var a2EB=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var t3EB=_v()
_(a2EB,t3EB)
var e4EB=function(o6EB,b5EB,x7EB,gg){
var f9EB=_mz(z,'view',['class',10,'style',1],[],o6EB,b5EB,gg)
var c0EB=_n('view')
_rz(z,c0EB,'class',12,o6EB,b5EB,gg)
var hAFB=_oz(z,13,o6EB,b5EB,gg)
_(c0EB,hAFB)
_(f9EB,c0EB)
var oBFB=_n('view')
_rz(z,oBFB,'class',14,o6EB,b5EB,gg)
var cCFB=_oz(z,15,o6EB,b5EB,gg)
_(oBFB,cCFB)
_(f9EB,oBFB)
_(x7EB,f9EB)
return x7EB
}
t3EB.wxXCkey=2
_2z(z,8,e4EB,e,s,gg,t3EB,'v','i','i')
_(hWEB,a2EB)
}
var oXEB=_v()
_(cVEB,oXEB)
if(_oz(z,16,e,s,gg)){oXEB.wxVkey=1
var oDFB=_n('view')
_rz(z,oDFB,'class',17,e,s,gg)
var lEFB=_v()
_(oDFB,lEFB)
var aFFB=function(eHFB,tGFB,bIFB,gg){
var xKFB=_n('view')
var oLFB=_v()
_(xKFB,oLFB)
if(_oz(z,22,eHFB,tGFB,gg)){oLFB.wxVkey=1
var fMFB=_n('view')
_rz(z,fMFB,'class',23,eHFB,tGFB,gg)
var oPFB=_n('view')
_rz(z,oPFB,'class',24,eHFB,tGFB,gg)
var cQFB=_oz(z,25,eHFB,tGFB,gg)
_(oPFB,cQFB)
_(fMFB,oPFB)
var cNFB=_v()
_(fMFB,cNFB)
if(_oz(z,26,eHFB,tGFB,gg)){cNFB.wxVkey=1
var oRFB=_n('view')
_rz(z,oRFB,'class',27,eHFB,tGFB,gg)
var lSFB=_oz(z,28,eHFB,tGFB,gg)
_(oRFB,lSFB)
_(cNFB,oRFB)
}
var hOFB=_v()
_(fMFB,hOFB)
if(_oz(z,29,eHFB,tGFB,gg)){hOFB.wxVkey=1
var aTFB=_n('view')
_rz(z,aTFB,'class',30,eHFB,tGFB,gg)
var tUFB=_v()
_(aTFB,tUFB)
var eVFB=function(oXFB,bWFB,xYFB,gg){
var f1FB=_n('text')
_rz(z,f1FB,'class',35,oXFB,bWFB,gg)
var c2FB=_oz(z,36,oXFB,bWFB,gg)
_(f1FB,c2FB)
_(xYFB,f1FB)
return xYFB
}
tUFB.wxXCkey=2
_2z(z,33,eVFB,eHFB,tGFB,gg,tUFB,'item','_index','_index')
_(hOFB,aTFB)
}
cNFB.wxXCkey=1
hOFB.wxXCkey=1
_(oLFB,fMFB)
}
oLFB.wxXCkey=1
_(bIFB,xKFB)
return bIFB
}
lEFB.wxXCkey=2
_2z(z,20,aFFB,e,s,gg,lEFB,'v','i','i')
_(oXEB,oDFB)
}
var cYEB=_v()
_(cVEB,cYEB)
if(_oz(z,37,e,s,gg)){cYEB.wxVkey=1
var h3FB=_n('view')
_rz(z,h3FB,'class',38,e,s,gg)
var o4FB=_n('view')
_rz(z,o4FB,'class',39,e,s,gg)
var c5FB=_n('view')
_rz(z,c5FB,'class',40,e,s,gg)
var o6FB=_oz(z,41,e,s,gg)
_(c5FB,o6FB)
_(o4FB,c5FB)
var l7FB=_n('view')
_rz(z,l7FB,'class',42,e,s,gg)
var a8FB=_oz(z,43,e,s,gg)
_(l7FB,a8FB)
_(o4FB,l7FB)
_(h3FB,o4FB)
_(cYEB,h3FB)
}
hWEB.wxXCkey=1
oXEB.wxXCkey=1
cYEB.wxXCkey=1
_(r,cVEB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/table-card/index.wxml'] = [$gwx97_XC_51, './train/pages/grab-order-status/components/table-card/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/table-card/index.wxml'] = $gwx97_XC_51( './train/pages/grab-order-status/components/table-card/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-order-status/components/table-card/index.wxss'] = setCssToHead([".",[1],"order-detail{background:#fff;width:100%}\n.",[1],"order-detail .",[1],"title{color:#000;font-size:",[0,34],";line-height:",[0,48],";padding:",[0,30]," ",[0,30]," 0;text-align:left}\n.",[1],"order-detail .",[1],"footer{font-size:",[0,34],";letter-spacing:",[0,-.54],";padding:",[0,4]," 0;position:relative}\n.",[1],"order-detail .",[1],"footer::before{border-top:",[0,2]," solid #e5e5e5;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n.",[1],"order-detail .",[1],"footer .",[1],"item-label{color:#333}\n.",[1],"order-detail .",[1],"footer .",[1],"item-text{color:#ff9a14;letter-spacing:",[0,-.58],"}\n.",[1],"order-detail .",[1],"detail{color:#333;font-size:",[0,30],";margin:0 ",[0,30],"}\n.",[1],"order-detail .",[1],"detail .",[1],"detail-item{display:-webkit-box;line-height:",[0,42],";padding:",[0,28]," 0}\n.",[1],"order-detail .",[1],"detail .",[1],"detail-item .",[1],"item-label{-webkit-box-flex:1;color:#666}\n.",[1],"order-detail .",[1],"detail .",[1],"detail-item .",[1],"slash{display:inline-block}\n.",[1],"order-detail .",[1],"detail .",[1],"detail-item .",[1],"separator:not(:last-child)::after{color:#ccc;content:\x22/\x22;font-size:",[0,30],"}\n.",[1],"order-detail .",[1],"detail .",[1],"detail-item .",[1],"item-text{word-wrap:break-word;overflow:hidden;text-align:right;width:",[0,540],";word-break:break-all}\n.",[1],"order-detail .",[1],"detail .",[1],"item-center:not(:first-child){padding-top:",[0,24],"}\n.",[1],"order-detail .",[1],"big .",[1],"detail-item{padding:",[0,36]," 0}\n.",[1],"order-detail .",[1],"list .",[1],"detail-item{position:relative}\n.",[1],"order-detail .",[1],"list .",[1],"detail-item::before{border-top:",[0,2]," solid #e5e5e5;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n.",[1],"order-detail .",[1],"list-bottom{padding-bottom:",[0,68],"}\n",],undefined,{path:"./train/pages/grab-order-status/components/table-card/index.wxss"});
}$gwx97_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_52 || [];
function gz$gwx97_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'showEmptyPage']]])
Z([3,'page'])
Z([[7],[3,'codeType']])
Z([[7],[3,'count']])
Z([[7],[3,'countFontSize']])
Z([[7],[3,'currentTime']])
Z([[7],[3,'qDeadline']])
Z([[7],[3,'isFromOrder']])
Z([[7],[3,'lastPayLimitTime']])
Z([[7],[3,'lastTime']])
Z([[7],[3,'isPayFirst']])
Z([[7],[3,'payTimeOut']])
Z(z[6])
Z([[7],[3,'qorderStatusCode']])
Z([[7],[3,'qticketStartTime']])
Z([[7],[3,'refreshStatus']])
Z([[7],[3,'startQTicket']])
Z([[7],[3,'statusMessage']])
Z([[7],[3,'showPage']])
Z([[2,'&&'],[[7],[3,'speedTraceInfo']],[[7],[3,'currentLevel']]])
Z([3,'trace-tips'])
Z([3,'speed-trace-info-icon'])
Z([a,[3,'background-image: url('],[[6],[[7],[3,'speedTraceInfo']],[3,'iconUrl']],[3,')']])
Z([a,[3,'您正在享受'],[[6],[[7],[3,'speedTraceInfo']],[3,'name']],[3,'，已默认提速至'],[[6],[[7],[3,'currentLevel']],[3,'currentLevelName']]])
Z([3,'main'])
Z([[7],[3,'isShowSnappingupPackage']])
Z([[7],[3,'activebarRate']])
Z([3,'goToInvite'])
Z([[7],[3,'canFriendSpeedUp']])
Z(z[10])
Z(z[25])
Z([[7],[3,'nextLevel']])
Z([[7],[3,'qorderId']])
Z([[7],[3,'speedTraceInfo']])
Z([[7],[3,'speedUpData']])
Z(z[18])
Z([[7],[3,'candidateInfo']])
Z([[7],[3,'openOrderStatus']])
Z(z[25])
Z([[7],[3,'selectInfo']])
Z([3,'buyBack'])
Z([3,'cancelOrder'])
Z([3,'continueOrder'])
Z([[7],[3,'cancelText']])
Z([[7],[3,'continueText']])
Z([[7],[3,'snapOrWait']])
Z([3,'order-detail-warper'])
Z([a,[3,'padding-bottom: '],[[7],[3,'safeAreaHeight']],[3,'rpx;']])
Z([3,'orderInfo.orderId'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'toPayText']]],[1,'detail-bottom order-detail-btn'],[1,'order-detail-btn']])
Z([3,'onShowDetail'])
Z([3,'descption'])
Z([3,'订单明细'])
Z([3,'detail-arrow'])
Z([[2,'||'],[[7],[3,'snapOrWait']],[[2,'!'],[[2,'!'],[[7],[3,'toPayText']]]]])
Z(z[27])
Z([3,'payStart'])
Z([3,'paySuccess'])
Z([[7],[3,'btnDetail']])
Z(z[28])
Z([[7],[3,'hasDetail']])
Z([[7],[3,'list']])
Z([[7],[3,'orderId']])
Z([[7],[3,'payPrice']])
Z(z[47][2])
Z([[7],[3,'toPayText']])
Z([[7],[3,'showDetail']])
Z(z[50])
Z([[7],[3,'content']])
Z(z[62])
Z([[7],[3,'qcontent']])
Z(z[32])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_52=true;
var x=['./train/pages/grab-order-status/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_52_1()
var e0FB=_v()
_(r,e0FB)
if(_oz(z,0,e,s,gg)){e0FB.wxVkey=1
var bAGB=_n('view')
_rz(z,bAGB,'class',1,e,s,gg)
var fEGB=_mz(z,'status-header',['codeType',2,'count',1,'countFontSize',2,'currentTime',3,'deadlineTime',4,'isFromOrder',5,'lastPayLimitTime',6,'lastTime',7,'payFirst',8,'payTimeOut',9,'qDeadline',10,'qorderStatusCode',11,'qticketStartTime',12,'refreshStatus',13,'startQTicket',14,'statusMessage',15,'type',16],[],e,s,gg)
_(bAGB,fEGB)
var oBGB=_v()
_(bAGB,oBGB)
if(_oz(z,19,e,s,gg)){oBGB.wxVkey=1
var cFGB=_n('view')
_rz(z,cFGB,'class',20,e,s,gg)
var hGGB=_mz(z,'text',['class',21,'style',1],[],e,s,gg)
_(cFGB,hGGB)
var oHGB=_n('text')
var cIGB=_oz(z,23,e,s,gg)
_(oHGB,cIGB)
_(cFGB,oHGB)
_(oBGB,cFGB)
}
var oJGB=_n('view')
_rz(z,oJGB,'class',24,e,s,gg)
var lKGB=_v()
_(oJGB,lKGB)
if(_oz(z,25,e,s,gg)){lKGB.wxVkey=1
var aLGB=_mz(z,'speed-warper',['activebarRate',26,'bind:goToInvite',1,'canFriendSpeedUp',2,'isPayFirst',3,'isShowSnappingupPackage',4,'nextLevel',5,'qorderId',6,'speedTraceInfo',7,'speedUpData',8,'type',9],[],e,s,gg)
_(lKGB,aLGB)
}
var tMGB=_mz(z,'candidate-warper',['candidateInfo',36,'openOrderStatus',1],[],e,s,gg)
_(oJGB,tMGB)
var eNGB=_mz(z,'order-info',['isShowSnappingupPackage',38,'selectInfo',1],[],e,s,gg)
_(oJGB,eNGB)
var bOGB=_mz(z,'button-warper',['bind:buyBack',40,'bind:cancelOrder',1,'bind:continueOrder',2,'cancelText',3,'continueText',4,'snapOrWait',5],[],e,s,gg)
_(oJGB,bOGB)
var oPGB=_mz(z,'view',['class',46,'style',1],[],e,s,gg)
var xQGB=_v()
_(oPGB,xQGB)
if(_oz(z,48,e,s,gg)){xQGB.wxVkey=1
var oRGB=_n('view')
_rz(z,oRGB,'class',49,e,s,gg)
var fSGB=_mz(z,'text',['bindtap',50,'class',1],[],e,s,gg)
var cTGB=_oz(z,52,e,s,gg)
_(fSGB,cTGB)
_(oRGB,fSGB)
var hUGB=_n('text')
_rz(z,hUGB,'class',53,e,s,gg)
_(oRGB,hUGB)
_(xQGB,oRGB)
}
xQGB.wxXCkey=1
_(oJGB,oPGB)
lKGB.wxXCkey=1
lKGB.wxXCkey=3
_(bAGB,oJGB)
var xCGB=_v()
_(bAGB,xCGB)
if(_oz(z,54,e,s,gg)){xCGB.wxVkey=1
var oVGB=_mz(z,'bottom-warper',['bind:goToInvite',55,'bind:payStart',1,'bind:paySuccess',2,'btnDetail',3,'canFriendSpeedUp',4,'hasDetail',5,'list',6,'orderId',7,'payPrice',8,'safeAreaHeight',9,'toPayText',10],[],e,s,gg)
_(xCGB,oVGB)
}
var oDGB=_v()
_(bAGB,oDGB)
if(_oz(z,66,e,s,gg)){oDGB.wxVkey=1
var cWGB=_mz(z,'detail-modal',['bind:onShowDetail',67,'content',1,'orderId',2,'qcontent',3,'qorderId',4],[],e,s,gg)
_(oDGB,cWGB)
}
oBGB.wxXCkey=1
xCGB.wxXCkey=1
xCGB.wxXCkey=3
oDGB.wxXCkey=1
oDGB.wxXCkey=3
_(e0FB,bAGB)
}
e0FB.wxXCkey=1
e0FB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/index.wxml'] = [$gwx97_XC_52, './train/pages/grab-order-status/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/index.wxml'] = $gwx97_XC_52( './train/pages/grab-order-status/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-order-status/index.wxss'] = setCssToHead([[2,"./train/scss/fonts/iconfont.wxss"],".",[1],"page{background:#f5f5f5;min-height:100vh}\n.",[1],"page .",[1],"main{background-color:#f5f5f5;margin-bottom:",[0,28],"}\n.",[1],"page .",[1],"order-detail-btn{background-color:#fff;color:#666;display:flex;font-size:",[0,30],";line-height:",[0,94],";margin-top:",[0,20],";padding:0 ",[0,40],";position:relative}\n.",[1],"page .",[1],"order-detail-btn::after{border-bottom:",[0,2]," solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scaleY(.5) translateZ(0);transform-origin:left bottom;width:100%;z-index:10}\n.",[1],"page .",[1],"order-detail-btn::before{border-top:",[0,2]," solid #e6e6e6;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n.",[1],"page .",[1],"order-detail-btn .",[1],"descption{flex:1}\n.",[1],"page .",[1],"order-detail-btn .",[1],"detail-arrow{border-right:",[0,2]," solid #ccc;border-top:",[0,2]," solid #ccc;color:#ccc;content:\x22\x22;display:block;height:",[0,14],";position:relative;right:0;top:",[0,40],";transform:rotate(45deg);width:",[0,14],"}\n.",[1],"page .",[1],"detail-bottom{margin-bottom:",[0,98],"}\n.",[1],"page .",[1],"order-detail-warper{padding-bottom:",[0,20],"}\n.",[1],"page .",[1],"trace-tips{align-items:baseline;background-color:#fff;color:#999;display:flex;flex-flow:row;font-size:12px;height:38px;line-height:38px;margin-bottom:20px;padding-left:20px}\n.",[1],"page .",[1],"speed-trace-info-icon{background-size:100% 100%;display:inline-block;height:12px;margin-right:6px;width:10px}\n.",[1],"page .",[1],"speed-trace-info-text{display:inline-block}\n",],undefined,{path:"./train/pages/grab-order-status/index.wxss"});
}$gwx97_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_53 || [];
function gz$gwx97_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'select-seat-page'])
Z([3,'tips'])
Z([3,'iconfont icon-shuomingx'])
Z([3,'tips-text'])
Z([3,'多选几个座席，抢票成功率更高。选择后暂收最高票价，出票后视实际情况退还差额。'])
Z([3,'seat-list'])
Z([[7],[3,'allSeats']])
Z([3,'index'])
Z([3,'selectSeat'])
Z([3,'seat-item'])
Z([[7],[3,'index']])
Z([a,[3,'iconfont '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isChecked']],[1,'icon-gouxuanx'],[1,'icon-gouxuankuang']]])
Z([a,[3,'seat-name '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isChecked']],[1,'seat-name-active'],[1,'']]])
Z([a,[[6],[[7],[3,'item']],[3,'seatTypeName']]])
Z([[2,'&&'],[[7],[3,'isStudent']],[[6],[[7],[3,'item']],[3,'supportStudent']]])
Z([3,'student-seat-type'])
Z([3,'学'])
Z([3,'seat-price'])
Z([3,'rmb'])
Z([3,'¥'])
Z([a,[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'supportStudent']],[[6],[[7],[3,'item']],[3,'studentPrice']],[[6],[[7],[3,'item']],[3,'seatPrice']]],[3,' ']])
Z([3,'btns'])
Z([3,'reset'])
Z([a,[3,'btn reset '],[[2,'?:'],[[7],[3,'canReset']],[1,'active'],[1,'']]])
Z([3,'重置'])
Z([3,'confirm'])
Z([3,'btn confirm'])
Z([3,'确定'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_53=true;
var x=['./train/pages/grab-select-seat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_53_1()
var lYGB=_n('view')
_rz(z,lYGB,'class',0,e,s,gg)
var aZGB=_n('view')
_rz(z,aZGB,'class',1,e,s,gg)
var t1GB=_n('text')
_rz(z,t1GB,'class',2,e,s,gg)
_(aZGB,t1GB)
var e2GB=_n('text')
_rz(z,e2GB,'class',3,e,s,gg)
var b3GB=_oz(z,4,e,s,gg)
_(e2GB,b3GB)
_(aZGB,e2GB)
_(lYGB,aZGB)
var o4GB=_n('view')
_rz(z,o4GB,'class',5,e,s,gg)
var x5GB=_v()
_(o4GB,x5GB)
var o6GB=function(c8GB,f7GB,h9GB,gg){
var cAHB=_mz(z,'view',['bindtap',8,'class',1,'data-index',2],[],c8GB,f7GB,gg)
var lCHB=_n('text')
_rz(z,lCHB,'class',11,c8GB,f7GB,gg)
_(cAHB,lCHB)
var aDHB=_n('text')
_rz(z,aDHB,'class',12,c8GB,f7GB,gg)
var tEHB=_oz(z,13,c8GB,f7GB,gg)
_(aDHB,tEHB)
_(cAHB,aDHB)
var oBHB=_v()
_(cAHB,oBHB)
if(_oz(z,14,c8GB,f7GB,gg)){oBHB.wxVkey=1
var eFHB=_n('text')
_rz(z,eFHB,'class',15,c8GB,f7GB,gg)
var bGHB=_oz(z,16,c8GB,f7GB,gg)
_(eFHB,bGHB)
_(oBHB,eFHB)
}
var oHHB=_n('view')
_rz(z,oHHB,'class',17,c8GB,f7GB,gg)
var xIHB=_n('text')
_rz(z,xIHB,'class',18,c8GB,f7GB,gg)
var oJHB=_oz(z,19,c8GB,f7GB,gg)
_(xIHB,oJHB)
_(oHHB,xIHB)
var fKHB=_oz(z,20,c8GB,f7GB,gg)
_(oHHB,fKHB)
_(cAHB,oHHB)
oBHB.wxXCkey=1
_(h9GB,cAHB)
return h9GB
}
x5GB.wxXCkey=2
_2z(z,6,o6GB,e,s,gg,x5GB,'item','index','index')
_(lYGB,o4GB)
var cLHB=_n('view')
_rz(z,cLHB,'class',21,e,s,gg)
var hMHB=_mz(z,'view',['bindtap',22,'class',1],[],e,s,gg)
var oNHB=_oz(z,24,e,s,gg)
_(hMHB,oNHB)
_(cLHB,hMHB)
var cOHB=_mz(z,'view',['bindtap',25,'class',1],[],e,s,gg)
var oPHB=_oz(z,27,e,s,gg)
_(cOHB,oPHB)
_(cLHB,cOHB)
_(lYGB,cLHB)
_(r,lYGB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-select-seat/index.wxml'] = [$gwx97_XC_53, './train/pages/grab-select-seat/index.wxml'];else __wxAppCode__['train/pages/grab-select-seat/index.wxml'] = $gwx97_XC_53( './train/pages/grab-select-seat/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-select-seat/index.wxss'] = setCssToHead([[2,"./train/scss/fonts/iconfont.wxss"],".",[1],"select-seat-page{padding:",[0,32]," ",[0,40],"}\n.",[1],"select-seat-page .",[1],"tips{display:flex;flex-direction:row;padding-bottom:",[0,32],";position:relative}\n.",[1],"select-seat-page .",[1],"tips::after{border-bottom:",[0,2]," solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scale(.5) translateZ(0);transform-origin:left bottom;width:200%;z-index:10}\n.",[1],"select-seat-page .",[1],"tips .",[1],"icon-shuomingx{color:#ff7710;margin-right:",[0,6],"}\n.",[1],"select-seat-page .",[1],"tips .",[1],"tips-text{color:#999;font-size:",[0,26],"}\n.",[1],"select-seat-page .",[1],"seat-list{display:flex;flex-direction:row;flex-wrap:wrap;margin-top:",[0,12],"}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item{display:flex;flex-direction:row;flex-wrap:wrap;height:",[0,88],";line-height:",[0,88],";width:50%}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"icon-gouxuanx{color:#ff9a14}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"icon-gouxuankuang{color:#b3b3b3}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"seat-name{margin-left:",[0,20],"}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"seat-name-active{color:#ff7710}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"seat-name,.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"seat-price{font-size:",[0,28],"}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"student-seat-type{align-items:center;border:",[0,1]," solid #ccc;border-radius:",[0,6],";color:#666;display:flex;font-family:PingFang SC;font-size:",[0,20],";height:",[0,28],";justify-content:center;margin:",[0,30]," ",[0,4],";width:",[0,28],"}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"seat-price{color:#ff7710;margin-left:",[0,12],"}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"rmb{color:#ff7710;font-size:",[0,24],"}\n.",[1],"select-seat-page .",[1],"btns{display:flex;flex-direction:row;margin-top:",[0,80],"}\n.",[1],"select-seat-page .",[1],"btns .",[1],"btn{height:",[0,88],";line-height:",[0,88],";position:relative;text-align:center;width:",[0,310],"}\n.",[1],"select-seat-page .",[1],"btns .",[1],"btn::after{border-radius:",[0,16],";border-style:solid;border-width:1px;content:\x22\x22;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n@media (-webkit-min-device-pixel-ratio:1){.",[1],"select-seat-page .",[1],"btns .",[1],"btn::after{border-width:2px}\n}@media (-webkit-min-device-pixel-ratio:2){.",[1],"select-seat-page .",[1],"btns .",[1],"btn::after{border-width:1.5px}\n}@media (-webkit-min-device-pixel-ratio:3){.",[1],"select-seat-page .",[1],"btns .",[1],"btn::after{border-width:1px}\n}.",[1],"select-seat-page .",[1],"btns .",[1],"reset{color:#4d4d4d;margin-right:",[0,50],"}\n.",[1],"select-seat-page .",[1],"btns .",[1],"reset::after{border-color:#d9d9d9}\n.",[1],"select-seat-page .",[1],"btns .",[1],"active{color:#ff7710}\n.",[1],"select-seat-page .",[1],"btns .",[1],"active::after{border-color:#ff7710}\n.",[1],"select-seat-page .",[1],"btns .",[1],"active:active{opacity:.6}\n.",[1],"select-seat-page .",[1],"btns .",[1],"confirm{color:#ff7710}\n.",[1],"select-seat-page .",[1],"btns .",[1],"confirm::after{border-color:#ff7710}\n.",[1],"select-seat-page .",[1],"btns .",[1],"confirm:active{opacity:.6}\n",],undefined,{path:"./train/pages/grab-select-seat/index.wxss"});
}$gwx97_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_54 || [];
function gz$gwx97_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'selectTrain'])
Z([3,'train-item'])
Z([3,'train-info'])
Z([3,'train-info-top'])
Z([3,'start-time'])
Z([a,[[6],[[7],[3,'train']],[3,'startTime']]])
Z([3,'train-code'])
Z([a,[[6],[[7],[3,'train']],[3,'trainCode']]])
Z([3,'arrive-time'])
Z([a,[3,' '],[[6],[[7],[3,'train']],[3,'arriveTime']],[3,' ']])
Z([3,'status'])
Z([[6],[[7],[3,'train']],[3,'diffDay']])
Z([3,'day-diff'])
Z([a,[3,'+'],[[6],[[7],[3,'train']],[3,'diffDay']]])
Z([3,'train-info-mid'])
Z([3,'from-station-name'])
Z([a,[[6],[[7],[3,'train']],[3,'fromStationName']]])
Z([3,'duration'])
Z([3,'arrow-line'])
Z([a,[[6],[[7],[3,'train']],[3,'runTime']]])
Z([3,'to-station-name'])
Z([a,[[6],[[7],[3,'train']],[3,'toStationName']]])
Z([3,'price'])
Z([3,'rmb'])
Z([3,'¥'])
Z([a,[[6],[[7],[3,'train']],[3,'minTicketPrice']]])
Z([3,'text'])
Z([3,'起'])
Z([3,'checkbox'])
Z([a,[3,'iconfont '],[[2,'?:'],[[6],[[7],[3,'train']],[3,'isChecked']],[1,'icon-gouxuanx'],[1,'icon-gouxuankuang']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_54=true;
var x=['./train/pages/grab-select-train/components/train-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_54_1()
var aRHB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var tSHB=_n('view')
_rz(z,tSHB,'class',2,e,s,gg)
var eTHB=_n('view')
_rz(z,eTHB,'class',3,e,s,gg)
var bUHB=_n('text')
_rz(z,bUHB,'class',4,e,s,gg)
var oVHB=_oz(z,5,e,s,gg)
_(bUHB,oVHB)
_(eTHB,bUHB)
var xWHB=_n('text')
_rz(z,xWHB,'class',6,e,s,gg)
var oXHB=_oz(z,7,e,s,gg)
_(xWHB,oXHB)
_(eTHB,xWHB)
var fYHB=_n('view')
_rz(z,fYHB,'class',8,e,s,gg)
var cZHB=_oz(z,9,e,s,gg)
_(fYHB,cZHB)
var h1HB=_n('view')
_rz(z,h1HB,'class',10,e,s,gg)
var o2HB=_v()
_(h1HB,o2HB)
if(_oz(z,11,e,s,gg)){o2HB.wxVkey=1
var c3HB=_n('text')
_rz(z,c3HB,'class',12,e,s,gg)
var o4HB=_oz(z,13,e,s,gg)
_(c3HB,o4HB)
_(o2HB,c3HB)
}
o2HB.wxXCkey=1
_(fYHB,h1HB)
_(eTHB,fYHB)
_(tSHB,eTHB)
var l5HB=_n('view')
_rz(z,l5HB,'class',14,e,s,gg)
var a6HB=_n('text')
_rz(z,a6HB,'class',15,e,s,gg)
var t7HB=_oz(z,16,e,s,gg)
_(a6HB,t7HB)
_(l5HB,a6HB)
var e8HB=_n('view')
_rz(z,e8HB,'class',17,e,s,gg)
var b9HB=_n('view')
_rz(z,b9HB,'class',18,e,s,gg)
_(e8HB,b9HB)
var o0HB=_oz(z,19,e,s,gg)
_(e8HB,o0HB)
_(l5HB,e8HB)
var xAIB=_n('text')
_rz(z,xAIB,'class',20,e,s,gg)
var oBIB=_oz(z,21,e,s,gg)
_(xAIB,oBIB)
_(l5HB,xAIB)
_(tSHB,l5HB)
_(aRHB,tSHB)
var fCIB=_n('view')
_rz(z,fCIB,'class',22,e,s,gg)
var cDIB=_n('text')
_rz(z,cDIB,'class',23,e,s,gg)
var hEIB=_oz(z,24,e,s,gg)
_(cDIB,hEIB)
_(fCIB,cDIB)
var oFIB=_oz(z,25,e,s,gg)
_(fCIB,oFIB)
var cGIB=_n('text')
_rz(z,cGIB,'class',26,e,s,gg)
var oHIB=_oz(z,27,e,s,gg)
_(cGIB,oHIB)
_(fCIB,cGIB)
_(aRHB,fCIB)
var lIIB=_n('view')
_rz(z,lIIB,'class',28,e,s,gg)
var aJIB=_n('text')
_rz(z,aJIB,'class',29,e,s,gg)
_(lIIB,aJIB)
_(aRHB,lIIB)
_(r,aRHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-select-train/components/train-item/index.wxml'] = [$gwx97_XC_54, './train/pages/grab-select-train/components/train-item/index.wxml'];else __wxAppCode__['train/pages/grab-select-train/components/train-item/index.wxml'] = $gwx97_XC_54( './train/pages/grab-select-train/components/train-item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-select-train/components/train-item/index.wxss'] = setCssToHead([[2,"./train/scss/fonts/iconfont.wxss"],".",[1],"train-item{background-color:#fff;border-radius:",[0,8],";display:flex;flex-direction:row;margin:0 ",[0,24],";padding:",[0,18]," 0;position:relative}\n.",[1],"train-item::after{border-bottom:1px solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;right:0;transform:scaleY(.5) translateZ(0);transform-origin:left bottom}\n.",[1],"train-item \x3e .",[1],"train-info{flex:1}\n.",[1],"train-item .",[1],"train-info-top{align-items:center;display:flex;height:",[0,56],";line-height:",[0,56],"}\n.",[1],"train-item .",[1],"train-info-top \x3e .",[1],"arrive-time,.",[1],"train-item .",[1],"train-info-top \x3e .",[1],"start-time{color:#333;font-size:",[0,40],";font-weight:700;padding-top:",[0,4],";position:relative;width:",[0,162],"}\n.",[1],"train-item .",[1],"train-info-top \x3e .",[1],"start-time{text-align:left}\n.",[1],"train-item .",[1],"train-info-top \x3e .",[1],"arrive-time{text-align:right}\n.",[1],"train-item .",[1],"train-info-top \x3e .",[1],"arrive-time \x3e .",[1],"status{position:absolute;right:",[0,-10],";top:0}\n.",[1],"train-item .",[1],"train-info-top \x3e .",[1],"arrive-time \x3e .",[1],"status .",[1],"day-diff{color:#ff7366;display:inline-block;font-size:",[0,24],";left:0;position:absolute;text-align:left}\n.",[1],"train-item .",[1],"train-info-top \x3e .",[1],"train-code{color:#999;font-size:",[0,24],";text-align:center;width:",[0,120],"}\n.",[1],"train-item .",[1],"train-info-mid{display:flex;height:",[0,56],";line-height:",[0,56],";width:100%}\n.",[1],"train-item .",[1],"train-info-mid \x3e .",[1],"from-station-name,.",[1],"train-item .",[1],"train-info-mid \x3e .",[1],"to-station-name{color:grey;font-size:",[0,26],";width:",[0,162],"}\n.",[1],"train-item .",[1],"train-info-mid \x3e .",[1],"from-station-name{text-align:left}\n.",[1],"train-item .",[1],"train-info-mid \x3e .",[1],"to-station-name{text-align:right}\n.",[1],"train-item .",[1],"train-info-mid \x3e .",[1],"duration{color:#999;font-size:",[0,24],";position:relative;text-align:center;width:",[0,120],"}\n.",[1],"train-item .",[1],"train-info-mid \x3e .",[1],"duration \x3e .",[1],"arrow-line{background:url(https://p1.meituan.net/codeman/22ec843d829cf4aa10cbd43219b840ec250.png);background-repeat:no-repeat;background-size:contain;display:block;height:",[0,10],";margin:0 ",[0,6],";position:absolute;top:",[0,-6],";width:",[0,106],"}\n.",[1],"train-item \x3e .",[1],"price{align-items:center;color:#ff7710;display:flex;font-size:",[0,36],";font-weight:500;margin-left:",[0,72],";margin-top:",[0,-10],"}\n.",[1],"train-item \x3e .",[1],"price \x3e .",[1],"rmb{font-size:",[0,28],";font-weight:400;margin-top:",[0,6],"}\n.",[1],"train-item \x3e .",[1],"price \x3e .",[1],"text{font-size:",[0,24],";font-weight:400;margin-top:",[0,6],"}\n.",[1],"train-item \x3e .",[1],"checkbox{align-items:center;display:flex;justify-content:flex-end;width:",[0,190],"}\n.",[1],"train-item \x3e .",[1],"checkbox \x3e .",[1],"iconfont{color:#b8b8b8;font-size:",[0,36],"}\n.",[1],"train-item \x3e .",[1],"checkbox \x3e .",[1],"icon-gouxuankuang{color:#d8d8d8}\n.",[1],"train-item \x3e .",[1],"checkbox \x3e .",[1],"icon-gouxuanx{color:#ff9a14}\n",],undefined,{path:"./train/pages/grab-select-train/components/train-item/index.wxss"});
}$gwx97_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_55 || [];
function gz$gwx97_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'train-list-page'])
Z([3,'filter-container'])
Z([3,'changeEarlyFilter'])
Z([3,'filter-item'])
Z([a,[3,'iconfont '],[[2,'?:'],[[7],[3,'filterSortEarly']],[1,'icon-gouxuanx'],[1,'icon-gouxuankuang']]])
Z([a,[[2,'?:'],[[7],[3,'filterSortEarly']],[1,'从早到晚'],[1,'从晚到早']]])
Z([3,'changeGcdFilter'])
Z(z[3])
Z([a,z[4][1],[[2,'?:'],[[7],[3,'gcdSelected']],[1,'icon-gouxuanx'],[1,'icon-gouxuankuang']]])
Z([3,'高铁动车'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'filterTrain']],[3,'length']]]])
Z([3,'train-list'])
Z([[7],[3,'filterTrain']])
Z([3,'index'])
Z([3,'selectTrainHandler'])
Z([[7],[3,'item']])
Z([3,'no-result'])
Z([3,'img'])
Z([3,'没有帮您找到符合条件的车次'])
Z([3,'submit'])
Z([3,'saveSelectTrain'])
Z([3,'btn'])
Z([3,'确定'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_55=true;
var x=['./train/pages/grab-select-train/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_55_1()
var eLIB=_n('view')
_rz(z,eLIB,'class',0,e,s,gg)
var oNIB=_n('view')
_rz(z,oNIB,'class',1,e,s,gg)
var xOIB=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var oPIB=_n('text')
_rz(z,oPIB,'class',4,e,s,gg)
_(xOIB,oPIB)
var fQIB=_n('text')
var cRIB=_oz(z,5,e,s,gg)
_(fQIB,cRIB)
_(xOIB,fQIB)
_(oNIB,xOIB)
var hSIB=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var oTIB=_n('text')
_rz(z,oTIB,'class',8,e,s,gg)
_(hSIB,oTIB)
var cUIB=_n('text')
var oVIB=_oz(z,9,e,s,gg)
_(cUIB,oVIB)
_(hSIB,cUIB)
_(oNIB,hSIB)
_(eLIB,oNIB)
var bMIB=_v()
_(eLIB,bMIB)
if(_oz(z,10,e,s,gg)){bMIB.wxVkey=1
var lWIB=_n('view')
_rz(z,lWIB,'class',11,e,s,gg)
var aXIB=_v()
_(lWIB,aXIB)
var tYIB=function(b1IB,eZIB,o2IB,gg){
var o4IB=_mz(z,'train-item',['bind:selectTrainHandler',14,'train',1],[],b1IB,eZIB,gg)
_(o2IB,o4IB)
return o2IB
}
aXIB.wxXCkey=4
_2z(z,12,tYIB,e,s,gg,aXIB,'item','index','index')
_(bMIB,lWIB)
}
else{bMIB.wxVkey=2
var f5IB=_n('view')
_rz(z,f5IB,'class',16,e,s,gg)
var c6IB=_n('view')
_rz(z,c6IB,'class',17,e,s,gg)
_(f5IB,c6IB)
var h7IB=_n('view')
var o8IB=_oz(z,18,e,s,gg)
_(h7IB,o8IB)
_(f5IB,h7IB)
_(bMIB,f5IB)
}
var c9IB=_n('view')
_rz(z,c9IB,'class',19,e,s,gg)
var o0IB=_mz(z,'view',['bindtap',20,'class',1],[],e,s,gg)
var lAJB=_oz(z,22,e,s,gg)
_(o0IB,lAJB)
_(c9IB,o0IB)
_(eLIB,c9IB)
bMIB.wxXCkey=1
bMIB.wxXCkey=3
_(r,eLIB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-select-train/index.wxml'] = [$gwx97_XC_55, './train/pages/grab-select-train/index.wxml'];else __wxAppCode__['train/pages/grab-select-train/index.wxml'] = $gwx97_XC_55( './train/pages/grab-select-train/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-select-train/index.wxss'] = setCssToHead([[2,"./train/scss/fonts/iconfont.wxss"],".",[1],"train-list-page{background:#fff;box-sizing:border-box;display:flex;flex-direction:column;height:100vh;overflow:hidden;position:relative}\n.",[1],"train-list-page \x3e .",[1],"filter-container{align-items:center;background:#616df2;color:#fff;display:flex;font-size:",[0,30],";line-height:",[0,88],";margin-bottom:",[0,12],";width:100%}\n.",[1],"train-list-page \x3e .",[1],"filter-container \x3e .",[1],"filter-item{flex:1;text-align:center}\n.",[1],"train-list-page \x3e .",[1],"filter-container \x3e .",[1],"filter-item \x3e .",[1],"iconfont{color:#fff;font-size:",[0,30],";margin-right:",[0,16],"}\n.",[1],"train-list-page \x3e .",[1],"train-list{background:#fff;flex:1;min-height:0;overflow-y:scroll}\n.",[1],"train-list-page \x3e .",[1],"submit{background:#fff;box-sizing:border-box;padding:",[0,16]," ",[0,20]," calc(",[0,16]," + env(safe-area-inset-bottom) / 2);width:100%}\n.",[1],"train-list-page \x3e .",[1],"submit \x3e .",[1],"btn{background-image:linear-gradient(90deg,#ffa333,#ff8f36);border-radius:",[0,6],";color:#fff;font-size:",[0,34],";line-height:",[0,90],";text-align:center}\n.",[1],"train-list-page \x3e .",[1],"no-result{color:#999;flex:1;font-size:",[0,30],";min-height:0;padding-top:",[0,250],";text-align:center}\n.",[1],"train-list-page \x3e .",[1],"no-result \x3e .",[1],"img{background:url(https://p1.meituan.net/codeman/86c854d5887f79a62ba338d31c9fa57c26595.png);background-size:contain;height:",[0,260],";margin:",[0,50]," auto;width:",[0,260],"}\n",],undefined,{path:"./train/pages/grab-select-train/index.wxss"});
}$gwx97_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_56 || [];
function gz$gwx97_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleTap'])
Z([3,'t-cell link'])
Z([[7],[3,'hidden']])
Z([3,'t-cell-label'])
Z([3,' 抢票速度 '])
Z([3,'hot-tag-info'])
Z([[2,'||'],[[7],[3,'freePackNum']],[[7],[3,'payPackNum']]])
Z([3,'添加加速包，提升成功率'])
Z([3,'hot-tag'])
Z([3,'t-cell-fill layout-flex'])
Z([[2,'||'],[[2,'!'],[[7],[3,'speedUpLevel']]],[[2,'&&'],[[2,'!'],[[7],[3,'freePackNum']]],[[2,'!'],[[7],[3,'payPackNum']]]]])
Z([a,[[6],[[7],[3,'speedUpLevel']],[3,'name']],[3,'抢票']])
Z([3,'price'])
Z([a,[3,'¥'],[[7],[3,'price']]])
Z([3,'tag'])
Z([a,[[2,'||'],[[6],[[7],[3,'speedUpPackConfig']],[3,'tag']],[1,'抢不到全额退']]])
Z([[2,'&&'],[[7],[3,'speedUpPackLevels']],[[6],[[7],[3,'speedUpPackLevels']],[3,'length']]])
Z([[7],[3,'isShowActionSheet']])
Z([3,'pack-pop-tips'])
Z([a,[3,' '],[[2,'||'],[[6],[[7],[3,'speedUpPackConfig']],[3,'tips']],[1,'速度等级越高成功率越高，取消或超时未抢到全额退款']],[3,' ']])
Z([3,'pack-pop'])
Z([3,'handleSliderChange'])
Z([3,'handleSliderInput'])
Z([[2,'-'],[[6],[[7],[3,'speedUpPackLevels']],[3,'length']],[1,1]])
Z([1,0])
Z([1,1])
Z([[7],[3,'sliderValue']])
Z([3,'pack-list'])
Z([[7],[3,'speedUpPackLevels']])
Z([3,'name'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'speedUpLevel']],[3,'name']],[[6],[[7],[3,'item']],[3,'name']]],[1,'active'],[1,'']])
Z([a,z[19][1],[[6],[[7],[3,'item']],[3,'name']],z[19][1]])
Z([3,'pack-info'])
Z([3,'text'])
Z([a,z[19][1],z[11][1],[3,'抢票 ']])
Z([3,'pack-price'])
Z([3,' ¥'])
Z([3,'pack-price-num'])
Z([a,z[13][2]])
Z([3,'handleSubmit'])
Z([3,'pack-submit'])
Z([3,' 立即加速 '])
Z([[7],[3,'xProductDesc']])
Z([3,'x-product-info'])
Z([3,'iconfont icon-liwu'])
Z([3,'description'])
Z([a,[[7],[3,'xProductDesc']]])
Z([3,'iconfont icon-shuoming'])
Z([3,'free-pack-list'])
Z([[7],[3,'speedUpPackItems']])
Z([3,'packItemId'])
Z([3,'handleSelectPack'])
Z([3,'free-pack-item'])
Z([[7],[3,'index']])
Z([3,'free-pack-item-content'])
Z([3,'pack-num'])
Z([a,[3,'使用已有的'],[[6],[[7],[3,'item']],[3,'packNum']],[3,'个抢票加速包']])
Z([3,'pack-source'])
Z([a,[[6],[[7],[3,'item']],[3,'packTypeName']]])
Z([a,[3,'iconfont '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'__isSelected']],[1,'icon-gouxuanx'],[1,'icon-weigouxuanx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_56=true;
var x=['./train/pages/grab-submit/components/acceleration/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_56_1()
var tCJB=_mz(z,'view',['bind:tap',0,'class',1,'hidden',1],[],e,s,gg)
var bEJB=_n('view')
_rz(z,bEJB,'class',3,e,s,gg)
var oFJB=_oz(z,4,e,s,gg)
_(bEJB,oFJB)
_(tCJB,bEJB)
var xGJB=_mz(z,'view',['class',5,'hidden',1],[],e,s,gg)
var oHJB=_n('text')
var fIJB=_oz(z,7,e,s,gg)
_(oHJB,fIJB)
_(xGJB,oHJB)
var cJJB=_n('view')
_rz(z,cJJB,'class',8,e,s,gg)
_(xGJB,cJJB)
_(tCJB,xGJB)
var hKJB=_mz(z,'view',['class',9,'hidden',1],[],e,s,gg)
var oLJB=_n('text')
var cMJB=_oz(z,11,e,s,gg)
_(oLJB,cMJB)
_(hKJB,oLJB)
var oNJB=_n('text')
_rz(z,oNJB,'class',12,e,s,gg)
var lOJB=_oz(z,13,e,s,gg)
_(oNJB,lOJB)
_(hKJB,oNJB)
var aPJB=_n('view')
_rz(z,aPJB,'class',14,e,s,gg)
var tQJB=_oz(z,15,e,s,gg)
_(aPJB,tQJB)
_(hKJB,aPJB)
_(tCJB,hKJB)
var eDJB=_v()
_(tCJB,eDJB)
if(_oz(z,16,e,s,gg)){eDJB.wxVkey=1
var eRJB=_n('half-modal')
_rz(z,eRJB,'show',17,e,s,gg)
var bSJB=_n('view')
_rz(z,bSJB,'class',18,e,s,gg)
var oTJB=_oz(z,19,e,s,gg)
_(bSJB,oTJB)
_(eRJB,bSJB)
var xUJB=_n('view')
_rz(z,xUJB,'class',20,e,s,gg)
var fWJB=_mz(z,'pack-slider',['bind:change',21,'bind:input',1,'max',2,'min',3,'step',4,'value',5],[],e,s,gg)
_(xUJB,fWJB)
var cXJB=_n('view')
_rz(z,cXJB,'class',27,e,s,gg)
var hYJB=_v()
_(cXJB,hYJB)
var oZJB=function(o2JB,c1JB,l3JB,gg){
var t5JB=_n('view')
_rz(z,t5JB,'class',30,o2JB,c1JB,gg)
var e6JB=_oz(z,31,o2JB,c1JB,gg)
_(t5JB,e6JB)
_(l3JB,t5JB)
return l3JB
}
hYJB.wxXCkey=2
_2z(z,28,oZJB,e,s,gg,hYJB,'item','index','name')
_(xUJB,cXJB)
var b7JB=_n('view')
_rz(z,b7JB,'class',32,e,s,gg)
var o8JB=_n('view')
_rz(z,o8JB,'class',33,e,s,gg)
var x9JB=_oz(z,34,e,s,gg)
_(o8JB,x9JB)
var o0JB=_n('text')
_rz(z,o0JB,'class',35,e,s,gg)
var fAKB=_oz(z,36,e,s,gg)
_(o0JB,fAKB)
var cBKB=_n('text')
_rz(z,cBKB,'class',37,e,s,gg)
var hCKB=_oz(z,38,e,s,gg)
_(cBKB,hCKB)
_(o0JB,cBKB)
_(o8JB,o0JB)
_(b7JB,o8JB)
var oDKB=_mz(z,'button',['catchtap',39,'class',1],[],e,s,gg)
var cEKB=_oz(z,41,e,s,gg)
_(oDKB,cEKB)
_(b7JB,oDKB)
_(xUJB,b7JB)
var oVJB=_v()
_(xUJB,oVJB)
if(_oz(z,42,e,s,gg)){oVJB.wxVkey=1
var oFKB=_n('view')
_rz(z,oFKB,'class',43,e,s,gg)
var lGKB=_n('view')
_rz(z,lGKB,'class',44,e,s,gg)
_(oFKB,lGKB)
var aHKB=_n('text')
_rz(z,aHKB,'class',45,e,s,gg)
var tIKB=_oz(z,46,e,s,gg)
_(aHKB,tIKB)
_(oFKB,aHKB)
var eJKB=_n('view')
_rz(z,eJKB,'class',47,e,s,gg)
_(oFKB,eJKB)
_(oVJB,oFKB)
}
oVJB.wxXCkey=1
_(eRJB,xUJB)
var bKKB=_n('view')
_rz(z,bKKB,'class',48,e,s,gg)
var oLKB=_v()
_(bKKB,oLKB)
var xMKB=function(fOKB,oNKB,cPKB,gg){
var oRKB=_mz(z,'view',['bind:tap',51,'class',1,'data-index',2],[],fOKB,oNKB,gg)
var cSKB=_n('view')
_rz(z,cSKB,'class',54,fOKB,oNKB,gg)
var oTKB=_n('view')
_rz(z,oTKB,'class',55,fOKB,oNKB,gg)
var lUKB=_oz(z,56,fOKB,oNKB,gg)
_(oTKB,lUKB)
_(cSKB,oTKB)
var aVKB=_n('view')
_rz(z,aVKB,'class',57,fOKB,oNKB,gg)
var tWKB=_oz(z,58,fOKB,oNKB,gg)
_(aVKB,tWKB)
_(cSKB,aVKB)
_(oRKB,cSKB)
var eXKB=_n('view')
_rz(z,eXKB,'class',59,fOKB,oNKB,gg)
_(oRKB,eXKB)
_(cPKB,oRKB)
return cPKB
}
oLKB.wxXCkey=2
_2z(z,49,xMKB,e,s,gg,oLKB,'item','index','packItemId')
_(eRJB,bKKB)
_(eDJB,eRJB)
}
eDJB.wxXCkey=1
eDJB.wxXCkey=3
_(r,tCJB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/acceleration/index.wxml'] = [$gwx97_XC_56, './train/pages/grab-submit/components/acceleration/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/acceleration/index.wxml'] = $gwx97_XC_56( './train/pages/grab-submit/components/acceleration/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-submit/components/acceleration/index.wxss'] = setCssToHead([".",[1],"hot-tag-info{align-items:center;color:#999;display:flex;flex:1;font-size:15px;position:relative}\n.",[1],"hot-tag{background-image:url(\x22https://p0.meituan.net/codeman/ec999274ac25f9fa1a5e0ecfb31aff6c1912.png\x22);background-repeat:no-repeat;background-size:cover;height:15px;position:relative;top:-6px;width:25px}\n.",[1],"main-info{color:#333;font-size:15px}\n.",[1],"price{margin-left:6px}\n.",[1],"tag{color:#5c95e6;font-size:12px;margin-left:10px;padding:2px 5px;position:relative}\n.",[1],"tag::after{border:1px solid;border-radius:",[0,8],";content:\x22\x22;display:block;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n.",[1],"pack-pop{padding:",[0,60]," ",[0,60]," 0}\n.",[1],"pack-pop-tips{background:rgba(255,147,53,.2);color:#ff7710;font-size:",[0,24],";letter-spacing:0;line-height:",[0,34],";min-height:",[0,78],";padding:",[0,22]," ",[0,40],";position:relative;text-align:center}\n.",[1],"pack-pop-tips::after{border-bottom:",[0,2]," solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scaleY(.5) translateZ(0);transform-origin:left bottom;width:100%;z-index:10}\n.",[1],"pack-list{align-items:center;color:#999;display:flex;font-size:",[0,24],";justify-content:space-between;margin-top:",[0,28],"}\n.",[1],"pack-list \x3e .",[1],"active{color:#333}\n.",[1],"pack-info{align-items:center;color:#999;display:flex;font-size:",[0,26],";justify-content:space-between;margin-top:",[0,28],"}\n.",[1],"pack-info \x3e .",[1],"text{color:#333;font-size:",[0,24],"}\n.",[1],"pack-price{color:#ff6838;font-size:",[0,30],";margin-right:",[0,6],"}\n.",[1],"pack-price-num{font-size:",[0,48],"}\n.",[1],"pack-submit{background-color:var(--active-color);border-radius:",[0,8],";color:#fff;font-size:",[0,34],";height:",[0,90],";line-height:",[0,90],";padding:0 ",[0,62],";position:relative;text-align:center}\n.",[1],"pack-submit:active{opacity:.7}\n.",[1],"free-pack-list{margin-top:",[0,60],";padding-left:",[0,40],"}\n.",[1],"free-pack-item,.",[1],"free-pack-list{box-sizing:border-box;position:relative}\n.",[1],"free-pack-item{align-items:center;display:flex;height:",[0,162],";padding:",[0,40]," ",[0,40]," ",[0,40]," 0}\n.",[1],"free-pack-item-content{flex:1}\n.",[1],"free-pack-item-content \x3e .",[1],"pack-num{color:#666;font-size:15px}\n.",[1],"free-pack-item-content \x3e .",[1],"pack-source{color:#999;font-size:13px;margin-top:2px}\n.",[1],"free-pack-item \x3e .",[1],"iconfont{color:#d2d5d7}\n.",[1],"free-pack-item \x3e .",[1],"icon-gouxuanx{color:var(--active-color)}\n.",[1],"free-pack-item + .",[1],"free-pack-item::before,.",[1],"free-pack-list::before{border-top:",[0,1]," solid #e6e6e6;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n.",[1],"x-product-info{align-items:center;display:flex;height:",[0,34],";margin-top:",[0,20],";position:relative}\n.",[1],"x-product-info \x3e .",[1],"icon-liwu{font-size:",[0,26],"}\n.",[1],"x-product-info \x3e .",[1],"descption,.",[1],"x-product-info \x3e .",[1],"icon-liwu{color:#999;line-height:",[0,34],";margin-right:",[0,12],";position:relative}\n.",[1],"x-product-info \x3e .",[1],"descption{font-size:",[0,24],"}\n.",[1],"x-product-info.",[1],"icon-shuoming{color:#ccc;font-size:",[0,32],";line-height:",[0,34],";position:relative;top:",[0,4],"}\n.",[1],"x-product-info.",[1],"icon-shuoming::after{background-color:initial;content:\x22\x22;height:",[0,60],";left:0;opacity:.2;position:absolute;top:0;transform:translate(-25%,-25%);width:",[0,60],"}\n",],undefined,{path:"./train/pages/grab-submit/components/acceleration/index.wxss"});
}$gwx97_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_57 || [];
function gz$gwx97_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ticket-info-wrapper'])
Z([a,[3,'train-station-info '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'ticketInfo']],[3,'trainCodes']],[[6],[[6],[[7],[3,'ticketInfo']],[3,'trainCodes']],[3,'length']]],[1,'has-date'],[1,'']]])
Z([3,'left'])
Z([3,'station-name'])
Z([a,[[6],[[7],[3,'ticketInfo']],[3,'fromStationName']]])
Z([[2,'&&'],[[6],[[7],[3,'ticketInfo']],[3,'trainCodes']],[[6],[[6],[[7],[3,'ticketInfo']],[3,'trainCodes']],[3,'length']]])
Z([a,[[6],[[6],[[6],[[7],[3,'ticketInfo']],[3,'trainCodes']],[1,0]],[3,'startTime']]])
Z([3,'arrow'])
Z([3,'right'])
Z(z[3])
Z([a,[[6],[[7],[3,'ticketInfo']],[3,'toStationName']]])
Z(z[5])
Z([3,'arrive-time'])
Z([a,[[6],[[6],[[6],[[7],[3,'ticketInfo']],[3,'trainCodes']],[1,0]],[3,'arriveTime']]])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'ticketInfo']],[3,'trainCodes']],[1,0]],[3,'diffDay']],[1,0]])
Z([3,'diff-day'])
Z([a,[3,'+'],[[6],[[6],[[6],[[7],[3,'ticketInfo']],[3,'trainCodes']],[1,0]],[3,'diffDay']]])
Z([3,'ticket-info'])
Z([3,'item'])
Z([3,'label'])
Z([3,'抢票车次'])
Z([3,'text text-overflow'])
Z([3,'train'])
Z([[2,'||'],[[6],[[7],[3,'ticketInfo']],[3,'trainCodes']],[[4],[[5]]]])
Z([3,'index'])
Z([3,'breadcrumb'])
Z([a,[[6],[[7],[3,'train']],[3,'trainCode']]])
Z(z[18])
Z(z[19])
Z([3,'抢票坐席'])
Z([3,'text text-overflow seat-type'])
Z([3,'seat'])
Z([[2,'||'],[[6],[[7],[3,'ticketInfo']],[3,'seatType']],[[4],[[5]]]])
Z(z[24])
Z(z[25])
Z([a,[3,' '],[[6],[[7],[3,'seat']],[3,'seatTypeName']],[3,' ']])
Z([[2,'&&'],[[7],[3,'isStudent']],[[6],[[7],[3,'seat']],[3,'supportStudent']]])
Z([3,'student-seat-type'])
Z([3,'学'])
Z(z[18])
Z(z[19])
Z([3,'出发日期'])
Z(z[21])
Z([3,'date'])
Z([[2,'||'],[[7],[3,'dates']],[[4],[[5]]]])
Z(z[24])
Z(z[25])
Z([a,[[7],[3,'date']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_57=true;
var x=['./train/pages/grab-submit/components/header/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_57_1()
var oZKB=_n('view')
_rz(z,oZKB,'class',0,e,s,gg)
var x1KB=_n('view')
_rz(z,x1KB,'class',1,e,s,gg)
var o2KB=_n('view')
_rz(z,o2KB,'class',2,e,s,gg)
var c4KB=_n('view')
_rz(z,c4KB,'class',3,e,s,gg)
var h5KB=_oz(z,4,e,s,gg)
_(c4KB,h5KB)
_(o2KB,c4KB)
var f3KB=_v()
_(o2KB,f3KB)
if(_oz(z,5,e,s,gg)){f3KB.wxVkey=1
var o6KB=_n('view')
var c7KB=_n('text')
var o8KB=_oz(z,6,e,s,gg)
_(c7KB,o8KB)
_(o6KB,c7KB)
_(f3KB,o6KB)
}
f3KB.wxXCkey=1
_(x1KB,o2KB)
var l9KB=_n('view')
_rz(z,l9KB,'class',7,e,s,gg)
_(x1KB,l9KB)
var a0KB=_n('view')
_rz(z,a0KB,'class',8,e,s,gg)
var eBLB=_n('view')
_rz(z,eBLB,'class',9,e,s,gg)
var bCLB=_oz(z,10,e,s,gg)
_(eBLB,bCLB)
_(a0KB,eBLB)
var tALB=_v()
_(a0KB,tALB)
if(_oz(z,11,e,s,gg)){tALB.wxVkey=1
var oDLB=_n('view')
_rz(z,oDLB,'class',12,e,s,gg)
var oFLB=_n('text')
var fGLB=_oz(z,13,e,s,gg)
_(oFLB,fGLB)
_(oDLB,oFLB)
var xELB=_v()
_(oDLB,xELB)
if(_oz(z,14,e,s,gg)){xELB.wxVkey=1
var cHLB=_n('text')
_rz(z,cHLB,'class',15,e,s,gg)
var hILB=_oz(z,16,e,s,gg)
_(cHLB,hILB)
_(xELB,cHLB)
}
xELB.wxXCkey=1
_(tALB,oDLB)
}
tALB.wxXCkey=1
_(x1KB,a0KB)
_(oZKB,x1KB)
var oJLB=_n('view')
_rz(z,oJLB,'class',17,e,s,gg)
var cKLB=_n('view')
_rz(z,cKLB,'class',18,e,s,gg)
var oLLB=_n('view')
_rz(z,oLLB,'class',19,e,s,gg)
var lMLB=_oz(z,20,e,s,gg)
_(oLLB,lMLB)
_(cKLB,oLLB)
var aNLB=_n('view')
_rz(z,aNLB,'class',21,e,s,gg)
var tOLB=_v()
_(aNLB,tOLB)
var ePLB=function(oRLB,bQLB,xSLB,gg){
var fULB=_n('text')
_rz(z,fULB,'class',25,oRLB,bQLB,gg)
var cVLB=_oz(z,26,oRLB,bQLB,gg)
_(fULB,cVLB)
_(xSLB,fULB)
return xSLB
}
tOLB.wxXCkey=2
_2z(z,23,ePLB,e,s,gg,tOLB,'train','index','index')
_(cKLB,aNLB)
_(oJLB,cKLB)
var hWLB=_n('view')
_rz(z,hWLB,'class',27,e,s,gg)
var oXLB=_n('view')
_rz(z,oXLB,'class',28,e,s,gg)
var cYLB=_oz(z,29,e,s,gg)
_(oXLB,cYLB)
_(hWLB,oXLB)
var oZLB=_n('view')
_rz(z,oZLB,'class',30,e,s,gg)
var l1LB=_v()
_(oZLB,l1LB)
var a2LB=function(e4LB,t3LB,b5LB,gg){
var x7LB=_n('view')
_rz(z,x7LB,'class',34,e4LB,t3LB,gg)
var f9LB=_oz(z,35,e4LB,t3LB,gg)
_(x7LB,f9LB)
var o8LB=_v()
_(x7LB,o8LB)
if(_oz(z,36,e4LB,t3LB,gg)){o8LB.wxVkey=1
var c0LB=_n('text')
_rz(z,c0LB,'class',37,e4LB,t3LB,gg)
var hAMB=_oz(z,38,e4LB,t3LB,gg)
_(c0LB,hAMB)
_(o8LB,c0LB)
}
o8LB.wxXCkey=1
_(b5LB,x7LB)
return b5LB
}
l1LB.wxXCkey=2
_2z(z,32,a2LB,e,s,gg,l1LB,'seat','index','index')
_(hWLB,oZLB)
_(oJLB,hWLB)
var oBMB=_n('view')
_rz(z,oBMB,'class',39,e,s,gg)
var cCMB=_n('view')
_rz(z,cCMB,'class',40,e,s,gg)
var oDMB=_oz(z,41,e,s,gg)
_(cCMB,oDMB)
_(oBMB,cCMB)
var lEMB=_n('view')
_rz(z,lEMB,'class',42,e,s,gg)
var aFMB=_v()
_(lEMB,aFMB)
var tGMB=function(bIMB,eHMB,oJMB,gg){
var oLMB=_n('text')
_rz(z,oLMB,'class',46,bIMB,eHMB,gg)
var fMMB=_oz(z,47,bIMB,eHMB,gg)
_(oLMB,fMMB)
_(oJMB,oLMB)
return oJMB
}
aFMB.wxXCkey=2
_2z(z,44,tGMB,e,s,gg,aFMB,'date','index','index')
_(oBMB,lEMB)
_(oJLB,oBMB)
_(oZKB,oJLB)
_(r,oZKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/header/index.wxml'] = [$gwx97_XC_57, './train/pages/grab-submit/components/header/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/header/index.wxml'] = $gwx97_XC_57( './train/pages/grab-submit/components/header/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-submit/components/header/index.wxss'] = setCssToHead([".",[1],"ticket-info-wrapper{background-color:#ffd420;color:#000;padding:",[0,10]," ",[0,24]," ",[0,30],"}\n.",[1],"train-station-info{align-items:center;color:#000;display:flex;font-size:",[0,48],";padding-bottom:",[0,50],";padding-top:",[0,20],"}\n.",[1],"train-station-info\x3e.",[1],"left{flex:1;min-width:0;text-align:right}\n.",[1],"train-station-info\x3e.",[1],"right{flex:1;min-width:0;text-align:left}\n.",[1],"train-station-info.",[1],"has-date{padding-bottom:",[0,24],";padding-top:",[0,6],"}\n.",[1],"train-station-info.",[1],"has-date .",[1],"station-name{color:#000;font-size:",[0,28],"}\n.",[1],"train-station-info\x3e.",[1],"arrow{background:url(https://p0.meituan.net/travelcube/2b67869bec79f34f00d20be77b47543c224.png) no-repeat 50%;background-size:100% 100%;display:inline-block;height:",[0,6],";margin-left:",[0,80],";margin-right:",[0,80],";width:",[0,120],"}\n.",[1],"arrive-time{position:relative}\n.",[1],"arrive-time\x3e.",[1],"diff-day{font-size:",[0,22],";margin-left:",[0,10],";position:absolute;top:",[0,12],"}\n.",[1],"ticket-info{background-color:hsla(0,0%,100%,.24);border-radius:",[0,8],";color:rgba(0,0,0,.84);font-size:",[0,28],";padding:",[0,24],"}\n.",[1],"ticket-info\x3e.",[1],"item{align-items:center;display:flex}\n.",[1],"ticket-info\x3e.",[1],"item+.",[1],"item{margin-top:",[0,26],"}\n.",[1],"ticket-info\x3e.",[1],"item\x3e.",[1],"label{color:rgba(0,0,0,.84)}\n.",[1],"ticket-info\x3e.",[1],"item\x3e.",[1],"text{flex:1;margin-left:",[0,30],"}\n.",[1],"seat-type .",[1],"breadcrumb{display:inline-block}\n.",[1],"seat-type .",[1],"breadcrumb .",[1],"student-seat-type{border:",[0,1]," solid #ccc;border-radius:",[0,6],";color:#666;font-family:PingFang SC;font-size:",[0,20],";margin-left:",[0,-4],";margin-right:",[0,8],";padding:0 ",[0,4],";position:relative;top:",[0,-3],"}\n",],undefined,{path:"./train/pages/grab-submit/components/header/index.wxss"});
}$gwx97_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_58 || [];
function gz$gwx97_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleTap'])
Z([3,'passenger-item'])
Z([[7],[3,'height']])
Z([3,'main'])
Z([[7],[3,'canRemove']])
Z([3,'handleRemove'])
Z([3,'passenger-item-remove'])
Z([3,'icon iconfont icon-Delete'])
Z([[7],[3,'canCheck']])
Z([a,[3,' passenger-item-check iconfont '],[[2,'?:'],[[7],[3,'disabled']],[1,'local-icon-weigouxuanx-disable'],[[2,'?:'],[[7],[3,'isChecked']],[1,'icon-gouxuanx'],[1,'icon-weigouxuanx']]],[3,' ']])
Z([3,'passenger-item-content'])
Z([[2,'?:'],[[7],[3,'disabled']],[1,'main-info disabled-passenger-main-info passenger-item-view'],[1,'main-info passenger-item-view']])
Z([a,[3,' '],[[6],[[7],[3,'passenger']],[3,'passenger_name']],[3,' ']])
Z([3,'passenger-item-type base passenger-type'])
Z([a,z[12][1],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'1']],[[6],[[7],[3,'passenger']],[3,'isStudentToAdult']]],[1,'本次以成人票购买'],[[2,'+'],[[6],[[7],[3,'passengerTypes']],[[7],[3,'type']]],[1,'票']]],z[12][1]])
Z([[2,'&&'],[[6],[[7],[3,'passenger']],[3,'passenger_status']],[[2,'!=='],[[6],[[6],[[7],[3,'passenger']],[3,'passenger_status']],[3,'code']],[1,'0']]])
Z([3,'passenger-item-type base'])
Z([3,'base warn'])
Z([a,[[6],[[6],[[7],[3,'passenger']],[3,'passenger_status']],[3,'name']]])
Z([[2,'==='],[[7],[3,'type']],[1,'3']])
Z([3,'passenger-item-identity'])
Z([a,[3,' 使用'],z[12][2],[3,'的证件取票 ']])
Z([[2,'?:'],[[7],[3,'disabled']],[1,'passenger-item-identity disabled-passenger-main-info'],[1,'passenger-item-identity']])
Z([a,z[12][1],[[6],[[7],[3,'passenger']],[3,'passenger_id_type_name']]])
Z([3,'base'])
Z([a,[[7],[3,'encryptPassengerIdNo']]])
Z([[7],[3,'canEdit']])
Z([3,'handleEdit'])
Z([[2,'?:'],[[6],[[7],[3,'passenger']],[3,'passengerPhoneMissTip']],[1,'edit-margin'],[1,'']])
Z([3,'edit-icon'])
Z([3,'https://p1.meituan.net/travelcube/034c8552d4153287948e6b73419e6849528.png'])
Z([[7],[3,'tip']])
Z([3,'passenger-item-tip'])
Z([a,z[12][1],[[7],[3,'tip']],z[12][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_58=true;
var x=['./train/pages/grab-submit/components/passenger-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_58_1()
var hOMB=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var cQMB=_n('view')
_rz(z,cQMB,'class',3,e,s,gg)
var oRMB=_v()
_(cQMB,oRMB)
if(_oz(z,4,e,s,gg)){oRMB.wxVkey=1
var tUMB=_mz(z,'view',['catch:tap',5,'class',1],[],e,s,gg)
var eVMB=_n('text')
_rz(z,eVMB,'class',7,e,s,gg)
_(tUMB,eVMB)
_(oRMB,tUMB)
}
var lSMB=_v()
_(cQMB,lSMB)
if(_oz(z,8,e,s,gg)){lSMB.wxVkey=1
var bWMB=_n('view')
_rz(z,bWMB,'class',9,e,s,gg)
_(lSMB,bWMB)
}
var oXMB=_n('view')
_rz(z,oXMB,'class',10,e,s,gg)
var oZMB=_n('view')
_rz(z,oZMB,'class',11,e,s,gg)
var c2MB=_oz(z,12,e,s,gg)
_(oZMB,c2MB)
var h3MB=_n('text')
_rz(z,h3MB,'class',13,e,s,gg)
var o4MB=_oz(z,14,e,s,gg)
_(h3MB,o4MB)
_(oZMB,h3MB)
var f1MB=_v()
_(oZMB,f1MB)
if(_oz(z,15,e,s,gg)){f1MB.wxVkey=1
var c5MB=_n('text')
_rz(z,c5MB,'class',16,e,s,gg)
var o6MB=_n('text')
_rz(z,o6MB,'class',17,e,s,gg)
var l7MB=_oz(z,18,e,s,gg)
_(o6MB,l7MB)
_(c5MB,o6MB)
_(f1MB,c5MB)
}
f1MB.wxXCkey=1
_(oXMB,oZMB)
var xYMB=_v()
_(oXMB,xYMB)
if(_oz(z,19,e,s,gg)){xYMB.wxVkey=1
var a8MB=_n('view')
_rz(z,a8MB,'class',20,e,s,gg)
var t9MB=_oz(z,21,e,s,gg)
_(a8MB,t9MB)
_(xYMB,a8MB)
}
else{xYMB.wxVkey=2
var e0MB=_n('view')
_rz(z,e0MB,'class',22,e,s,gg)
var bANB=_oz(z,23,e,s,gg)
_(e0MB,bANB)
var oBNB=_n('text')
_rz(z,oBNB,'class',24,e,s,gg)
var xCNB=_oz(z,25,e,s,gg)
_(oBNB,xCNB)
_(e0MB,oBNB)
_(xYMB,e0MB)
}
xYMB.wxXCkey=1
_(cQMB,oXMB)
var aTMB=_v()
_(cQMB,aTMB)
if(_oz(z,26,e,s,gg)){aTMB.wxVkey=1
var oDNB=_mz(z,'view',['catch:tap',27,'class',1],[],e,s,gg)
var fENB=_mz(z,'image',['class',29,'src',1],[],e,s,gg)
_(oDNB,fENB)
_(aTMB,oDNB)
}
oRMB.wxXCkey=1
lSMB.wxXCkey=1
aTMB.wxXCkey=1
aTMB.wxXCkey=3
_(hOMB,cQMB)
var oPMB=_v()
_(hOMB,oPMB)
if(_oz(z,31,e,s,gg)){oPMB.wxVkey=1
var cFNB=_n('view')
_rz(z,cFNB,'class',32,e,s,gg)
var hGNB=_oz(z,33,e,s,gg)
_(cFNB,hGNB)
_(oPMB,cFNB)
}
oPMB.wxXCkey=1
_(r,hOMB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/passenger-item/index.wxml'] = [$gwx97_XC_58, './train/pages/grab-submit/components/passenger-item/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/passenger-item/index.wxml'] = $gwx97_XC_58( './train/pages/grab-submit/components/passenger-item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-submit/components/passenger-item/index.wxss'] = setCssToHead([[2,"./train/scss/fonts/iconfont.wxss"],".",[1],"passenger-item{box-sizing:border-box;color:#333;font-size:",[0,30],";padding:",[0,26]," ",[0,24]," ",[0,22],";position:relative}\n.",[1],"passenger-item::after{border-bottom:",[0,2]," solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scaleY(.5) translateZ(0);transform-origin:left bottom;width:100%}\n.",[1],"warn{color:#ff9a14}\n.",[1],"passenger-item\x3e.",[1],"main{align-items:center;display:flex}\n.",[1],"passenger-item .",[1],"base{margin-left:",[0,8],"}\n.",[1],"passenger-item-remove{width:",[0,64],"}\n.",[1],"passenger-item-remove\x3e.",[1],"icon{color:#ff6838;font-size:",[0,40],"}\n.",[1],"passenger-item-check{color:#d2d5d7;width:",[0,64],"}\n.",[1],"passenger-item-check.",[1],"icon-gouxuanx{color:var(--active-color)}\n.",[1],"passenger-item-content{flex:1}\n.",[1],"passenger-main-info{color:#333;font-size:",[0,30],"}\n.",[1],"passenger-item-view{align-items:center;color:#000;display:flex;font-family:PingFang SC;font-size:",[0,28],";line-height:",[0,40],"}\n.",[1],"passenger-item-identity,.",[1],"passenger-item-type{color:#999;font-size:",[0,24],"}\n.",[1],"passenger-type{border:",[0,1]," solid #999;border-radius:",[0,6],";color:#999;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;height:",[0,30],";line-height:",[0,30],";margin:0 ",[0,6],";padding:",[0,1]," ",[0,6],";text-align:center}\n.",[1],"edit-icon{height:",[0,40],";margin-right:",[0,10],";width:",[0,40],"}\n.",[1],"edit-margin{margin-top:",[0,20],"}\n.",[1],"passenger-item-tip{color:#f5483b;font-size:",[0,22],";margin-left:",[0,62],";margin-right:",[0,62],";margin-top:",[0,5],"}\n.",[1],"disabled-passenger-main-info{color:rgba(0,0,0,.25)}\n.",[1],"local-icon-weigouxuanx-disable{background-color:#f2f3f6;border:",[0,2]," solid #d2d5d7;border-radius:",[0,6],";box-sizing:border-box;height:",[0,32],";margin-right:",[0,32],";width:",[0,32],"}\n",],undefined,{path:"./train/pages/grab-submit/components/passenger-item/index.wxss"});
}$gwx97_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_59 || [];
function gz$gwx97_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'passenger-container'])
Z([3,'handleAddPassenger'])
Z([3,'add-passenger'])
Z([[6],[[7],[3,'selectedPassengers']],[3,'length']])
Z([3,'iconfont icon-tianjia'])
Z([3,'添加乘客 '])
Z([[2,'!'],[[6],[[7],[3,'selectedPassengers']],[3,'length']]])
Z([3,'passenger-list'])
Z([3,'passenger'])
Z([[7],[3,'selectedPassengers']])
Z([3,'encNo'])
Z([3,'handleRemovePassenger'])
Z([1,true])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'passenger']],[3,'passenger_type']])
Z([[12],[[6],[[7],[3,'checkIsInclude']],[3,'passengerCardNoFormatting']],[[5],[[6],[[7],[3,'passenger']],[3,'passenger_id_no']]]])
Z([3,'128rpx'])
Z([[7],[3,'passenger']])
Z(z[14])
Z([3,'idx'])
Z([3,'childPassenger'])
Z([[6],[[7],[3,'passenger']],[3,'childrenCount']])
Z(z[19])
Z(z[11])
Z(z[12])
Z(z[13])
Z([3,'3'])
Z(z[16])
Z(z[17])
Z(z[26])
Z([3,'append-passenger'])
Z([3,'handleAppendPassenger'])
Z([3,'btn'])
Z([3,'添加乘客'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_59=true;
var x=['./train/pages/grab-submit/components/passenger/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_59_1()
var cINB=_n('view')
_rz(z,cINB,'class',0,e,s,gg)
var oJNB=_mz(z,'view',['bind:tap',1,'class',1,'hidden',2],[],e,s,gg)
var lKNB=_n('view')
_rz(z,lKNB,'class',4,e,s,gg)
_(oJNB,lKNB)
var aLNB=_oz(z,5,e,s,gg)
_(oJNB,aLNB)
_(cINB,oJNB)
var tMNB=_n('view')
_rz(z,tMNB,'hidden',6,e,s,gg)
var eNNB=_n('view')
_rz(z,eNNB,'class',7,e,s,gg)
var bONB=_v()
_(eNNB,bONB)
var oPNB=function(oRNB,xQNB,fSNB,gg){
var hUNB=_mz(z,'passenger-item',['bind:onremove',11,'canRemove',1,'data-index',2,'data-type',3,'encryptPassengerIdNo',4,'height',5,'passenger',6,'type',7],[],oRNB,xQNB,gg)
_(fSNB,hUNB)
var oVNB=_v()
_(fSNB,oVNB)
var cWNB=function(lYNB,oXNB,aZNB,gg){
var e2NB=_mz(z,'passenger-item',['bind:onremove',23,'canRemove',1,'data-index',2,'data-type',3,'height',4,'passenger',5,'type',6],[],lYNB,oXNB,gg)
_(aZNB,e2NB)
return aZNB
}
oVNB.wxXCkey=4
_2z(z,21,cWNB,oRNB,xQNB,gg,oVNB,'childPassenger','idx','idx')
return fSNB
}
bONB.wxXCkey=4
_2z(z,9,oPNB,e,s,gg,bONB,'passenger','index','encNo')
_(tMNB,eNNB)
var b3NB=_n('view')
_rz(z,b3NB,'class',30,e,s,gg)
var o4NB=_mz(z,'view',['bind:tap',31,'class',1],[],e,s,gg)
var x5NB=_oz(z,33,e,s,gg)
_(o4NB,x5NB)
_(b3NB,o4NB)
_(tMNB,b3NB)
_(cINB,tMNB)
_(r,cINB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/passenger/index.wxml'] = [$gwx97_XC_59, './train/pages/grab-submit/components/passenger/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/passenger/index.wxml'] = $gwx97_XC_59( './train/pages/grab-submit/components/passenger/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-submit/components/passenger/index.wxss'] = setCssToHead([[2,"./train/scss/fonts/iconfont.wxss"],".",[1],"passenger-container{background:#fff;margin-top:10px;position:relative}\n.",[1],"passenger-container::before{border-top:",[0,2]," solid #e6e6e6;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n.",[1],"add-passenger{align-items:center;color:var(--active-color);display:flex;font-size:",[0,30],";height:",[0,98],";justify-content:center;width:100%}\n.",[1],"icon-tianjia{font-size:",[0,40],";margin-right:",[0,16],"}\n.",[1],"append-passenger{align-items:center;box-sizing:border-box;color:var(--active-color);display:flex;font-size:",[0,30],";height:",[0,86],";padding-left:",[0,20],"}\n.",[1],"append-passenger \x3e .",[1],"btn{flex:1;position:relative;text-align:center}\n.",[1],"append-passenger \x3e .",[1],"btn + .",[1],"btn::before{border-left:",[0,2]," solid #e6e6e6;content:\x22\x22;display:inline-block;height:100%;left:0;position:absolute;top:0;transform:scaleX(.5) translateZ(0);transform-origin:left top}\n.",[1],"passenger-list::after{border-bottom:",[0,2]," solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scaleY(.5) translateZ(0);transform-origin:left bottom;width:100%}\n.",[1],"passenger-pop{display:flex;flex-direction:column;font-size:",[0,30],";height:",[0,850],"}\n.",[1],"passenger-pop-header{align-items:center;display:flex;font-size:",[0,30],";height:",[0,102],";justify-content:space-between;position:relative;width:100%}\n.",[1],"passenger-pop-header \x3e .",[1],"cancel,.",[1],"passenger-pop-header \x3e .",[1],"confirm{box-sizing:border-box;color:#666;line-height:",[0,102],";padding:0 ",[0,30],"}\n.",[1],"passenger-pop-action,.",[1],"passenger-pop-header \x3e .",[1],"confirm{color:var(--active-color)}\n.",[1],"passenger-pop-action{align-items:center;background-color:#fff;box-sizing:border-box;display:flex;font-size:",[0,30],";height:",[0,82],";padding:",[0,20],";position:relative;text-align:center}\n.",[1],"passenger-pop-action \x3e .",[1],"action{flex:1;position:relative}\n.",[1],"passenger-pop-action \x3e .",[1],"action + .",[1],"action::before{border-left:",[0,2]," solid #e6e6e6;content:\x22\x22;height:100%;left:0;position:absolute;top:0;transform:scaleX(.5) translateZ(0);transform-origin:left top}\n.",[1],"passenger-pop-list{background-color:#fff;flex:1;max-height:",[0,666],";position:relative}\n.",[1],"passenger-pop-list \x3e .",[1],"item{padding-bottom:",[0,22],";padding-top:",[0,26],";position:relative}\n.",[1],"passenger-pop-list \x3e .",[1],"item \x3e .",[1],"content{align-items:center;display:flex}\n.",[1],"passenger-pop-list \x3e .",[1],"item \x3e .",[1],"tip{color:#f5483b;font-size:",[0,22],";margin-left:",[0,62],";margin-right:43px;margin-top:",[0,5],"}\n.",[1],"passenger-pop-check{color:#d2d5d7;width:",[0,64],"}\n.",[1],"passenger-pop-check \x3e .",[1],"icon-gouxuanx{color:var(--active-color)}\n.",[1],"passenger-container::after,.",[1],"passenger-pop-action::after,.",[1],"passenger-pop-header::after,.",[1],"passenger-pop-list \x3e .",[1],"item::after{border-bottom:",[0,2]," solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scaleY(.5) translateZ(0);transform-origin:left bottom;width:100%}\n",],undefined,{path:"./train/pages/grab-submit/components/passenger/index.wxss"});
}$gwx97_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_60 || [];
function gz$gwx97_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleTap'])
Z([3,'t-cell link'])
Z([3,'t-cell-label'])
Z([3,' 付款方式 '])
Z([3,'t-cell-fill'])
Z([3,'text-overflow'])
Z([a,[3,' '],[[6],[[7],[3,'payWay']],[3,'tab']],[3,' ']])
Z([[2,'&&'],[[7],[3,'payChannel']],[[6],[[7],[3,'payChannel']],[3,'length']]])
Z([[7],[3,'isShowPayWayActionSheet']])
Z([3,'pay-way-list'])
Z([[7],[3,'payChannel']])
Z([3,'type'])
Z([3,'handleSelect'])
Z([3,'pay-way-item'])
Z([[7],[3,'index']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,4]],[1,'wechat-pay-icon'],[1,'pay-first-icon']])
Z([a,[[6],[[7],[3,'item']],[3,'tab']]])
Z([3,'iconfont icon-xuanze'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'type']],[[6],[[7],[3,'payWay']],[3,'type']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_60=true;
var x=['./train/pages/grab-submit/components/pay-way/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_60_1()
var f7NB=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var h9NB=_n('view')
_rz(z,h9NB,'class',2,e,s,gg)
var o0NB=_oz(z,3,e,s,gg)
_(h9NB,o0NB)
_(f7NB,h9NB)
var cAOB=_n('view')
_rz(z,cAOB,'class',4,e,s,gg)
var oBOB=_n('text')
_rz(z,oBOB,'class',5,e,s,gg)
var lCOB=_oz(z,6,e,s,gg)
_(oBOB,lCOB)
_(cAOB,oBOB)
_(f7NB,cAOB)
var c8NB=_v()
_(f7NB,c8NB)
if(_oz(z,7,e,s,gg)){c8NB.wxVkey=1
var aDOB=_n('half-modal')
_rz(z,aDOB,'show',8,e,s,gg)
var tEOB=_n('view')
_rz(z,tEOB,'class',9,e,s,gg)
var eFOB=_v()
_(tEOB,eFOB)
var bGOB=function(xIOB,oHOB,oJOB,gg){
var cLOB=_mz(z,'view',['catch:tap',12,'class',1,'data-index',2],[],xIOB,oHOB,gg)
var hMOB=_n('view')
var oNOB=_n('text')
_rz(z,oNOB,'class',15,xIOB,oHOB,gg)
_(hMOB,oNOB)
var cOOB=_n('text')
var oPOB=_oz(z,16,xIOB,oHOB,gg)
_(cOOB,oPOB)
_(hMOB,cOOB)
_(cLOB,hMOB)
var lQOB=_mz(z,'text',['class',17,'hidden',1],[],xIOB,oHOB,gg)
_(cLOB,lQOB)
_(oJOB,cLOB)
return oJOB
}
eFOB.wxXCkey=2
_2z(z,10,bGOB,e,s,gg,eFOB,'item','index','type')
_(aDOB,tEOB)
_(c8NB,aDOB)
}
c8NB.wxXCkey=1
c8NB.wxXCkey=3
_(r,f7NB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/pay-way/index.wxml'] = [$gwx97_XC_60, './train/pages/grab-submit/components/pay-way/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/pay-way/index.wxml'] = $gwx97_XC_60( './train/pages/grab-submit/components/pay-way/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-submit/components/pay-way/index.wxss'] = setCssToHead([".",[1],"pay-way-list{padding-left:",[0,40],"}\n.",[1],"pay-way-item{align-items:center;color:#333;display:flex;font-size:",[0,30],";height:",[0,120],";justify-content:space-between;line-height:",[0,120],";padding-right:",[0,40],";position:relative}\n.",[1],"icon-xuanze{color:var(--active-color)}\n.",[1],"pay-way-item + .",[1],"pay-way-item::before{border-top:",[0,2]," solid #e6e6e6;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left bottom;width:100%}\n.",[1],"wechat-pay-icon{background:url(https://p0.meituan.net/travelcube/172894d3fbe137275c796f26a591c5ce1533.png) no-repeat 50%;background-size:100% 100%;height:",[0,40],";transform:translateY(",[0,12],");width:",[0,40],"}\n.",[1],"pay-first-icon,.",[1],"wechat-pay-icon{display:inline-block;margin-right:",[0,16],"}\n.",[1],"pay-first-icon{background:url(https://p0.meituan.net/travelcube/36d483d9740dc82973501e8b96ded9581346.png) no-repeat 50%;background-size:100% 100%;height:",[0,36],";transform:translateY(",[0,7],");width:",[0,34],"}\n",],undefined,{path:"./train/pages/grab-submit/components/pay-way/index.wxss"});
}$gwx97_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_61 || [];
function gz$gwx97_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'t-cell'])
Z([[7],[3,'hidden']])
Z([3,'t-cell-label'])
Z([3,'抢票速度'])
Z([3,'t-cell-fill'])
Z([3,'speed-trace-text'])
Z([a,[3,' '],[[2,'||'],[[2,'&&'],[[7],[3,'speedTraceInfo']],[[6],[[7],[3,'speedTraceInfo']],[3,'name']]],[1,'']],[3,'，下单可提速至'],[[7],[3,'speedUpLevelName']],[3,' ']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_61=true;
var x=['./train/pages/grab-submit/components/speed-trace/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_61_1()
var tSOB=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var eTOB=_n('view')
_rz(z,eTOB,'class',2,e,s,gg)
var bUOB=_oz(z,3,e,s,gg)
_(eTOB,bUOB)
_(tSOB,eTOB)
var oVOB=_n('view')
_rz(z,oVOB,'class',4,e,s,gg)
var xWOB=_n('text')
_rz(z,xWOB,'class',5,e,s,gg)
var oXOB=_oz(z,6,e,s,gg)
_(xWOB,oXOB)
_(oVOB,xWOB)
_(tSOB,oVOB)
_(r,tSOB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/speed-trace/index.wxml'] = [$gwx97_XC_61, './train/pages/grab-submit/components/speed-trace/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/speed-trace/index.wxml'] = $gwx97_XC_61( './train/pages/grab-submit/components/speed-trace/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-submit/components/speed-trace/index.wxss'] = setCssToHead([".",[1],"speed-trace-text{color:#999;font-size:",[0,30],";position:relative}\n",],undefined,{path:"./train/pages/grab-submit/components/speed-trace/index.wxss"});
}$gwx97_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_62 || [];
function gz$gwx97_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'&&'],[[2,'&&'],[[7],[3,'isPayFirst']],[[7],[3,'hasStudentTicket']]],[[7],[3,'studentHighPriceTip']]],[1,'submit-area-wrapper submit-area-wrapper-tips'],[1,'submit-area-wrapper']])
Z([3,'handleModalMaskTap'])
Z([3,'noop'])
Z([3,'detail-modal'])
Z([[2,'!'],[[7],[3,'isShowDetail']]])
Z([3,'mask'])
Z([a,[3,'detail-list '],[[2,'?:'],[[7],[3,'isShowDetail']],[1,'show'],[1,'']]])
Z([[7],[3,'payDetail']])
Z([3,'label'])
Z([3,'detail-item'])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([3,'student-tips'])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[7],[3,'isPayFirst']]],[[2,'!'],[[7],[3,'hasStudentTicket']]]],[[2,'!'],[[7],[3,'studentHighPriceTip']]]])
Z([a,[3,' '],[[7],[3,'studentHighPriceTip']],[3,' ']])
Z([3,'submit-area'])
Z([3,'handleSubmit'])
Z([3,'submit-btn'])
Z([[7],[3,'isPayFirst']])
Z([3,'primary'])
Z([3,' 开始抢票 '])
Z([3,'submit-pay'])
Z([[2,'!'],[[7],[3,'isPayFirst']]])
Z([3,'price'])
Z([3,'¥'])
Z([3,'num'])
Z([a,[[7],[3,'payPrice']]])
Z([3,'voucher'])
Z([[2,'!'],[[7],[3,'voucherPrice']]])
Z([a,[3,'已优惠：¥'],[[7],[3,'voucherPrice']]])
Z([3,'toggleDetail'])
Z([a,[3,'toggle-detail arrow '],[[2,'?:'],[[7],[3,'isShowDetail']],[1,'down'],[1,'up']]])
Z([[2,'!'],[[7],[3,'hasTicket']]])
Z([3,'明细'])
Z(z[16])
Z(z[17])
Z([3,'submit'])
Z(z[19])
Z([3,'提交订单'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_62=true;
var x=['./train/pages/grab-submit/components/submit/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_62_1()
var cZOB=_n('view')
_rz(z,cZOB,'class',0,e,s,gg)
var h1OB=_mz(z,'view',['bind:tap',1,'catch:touchmove',1,'class',2,'hidden',3],[],e,s,gg)
var o2OB=_n('view')
_rz(z,o2OB,'class',5,e,s,gg)
_(h1OB,o2OB)
var c3OB=_n('view')
_rz(z,c3OB,'class',6,e,s,gg)
var o4OB=_v()
_(c3OB,o4OB)
var l5OB=function(t7OB,a6OB,e8OB,gg){
var o0OB=_n('view')
_rz(z,o0OB,'class',9,t7OB,a6OB,gg)
var xAPB=_n('view')
var oBPB=_oz(z,10,t7OB,a6OB,gg)
_(xAPB,oBPB)
_(o0OB,xAPB)
var fCPB=_n('view')
var cDPB=_oz(z,11,t7OB,a6OB,gg)
_(fCPB,cDPB)
_(o0OB,fCPB)
_(e8OB,o0OB)
return e8OB
}
o4OB.wxXCkey=2
_2z(z,7,l5OB,e,s,gg,o4OB,'item','index','label')
_(h1OB,c3OB)
_(cZOB,h1OB)
var hEPB=_mz(z,'view',['class',12,'hidden',1],[],e,s,gg)
var oFPB=_oz(z,14,e,s,gg)
_(hEPB,oFPB)
_(cZOB,hEPB)
var cGPB=_n('view')
_rz(z,cGPB,'class',15,e,s,gg)
var oHPB=_mz(z,'button',['bindtap',16,'class',1,'hidden',2,'type',3],[],e,s,gg)
var lIPB=_oz(z,20,e,s,gg)
_(oHPB,lIPB)
_(cGPB,oHPB)
var aJPB=_mz(z,'view',['class',21,'hidden',1],[],e,s,gg)
var tKPB=_n('view')
_rz(z,tKPB,'class',23,e,s,gg)
var eLPB=_n('view')
var bMPB=_n('text')
var oNPB=_oz(z,24,e,s,gg)
_(bMPB,oNPB)
_(eLPB,bMPB)
var xOPB=_n('text')
_rz(z,xOPB,'class',25,e,s,gg)
var oPPB=_oz(z,26,e,s,gg)
_(xOPB,oPPB)
_(eLPB,xOPB)
_(tKPB,eLPB)
var fQPB=_mz(z,'view',['class',27,'hidden',1],[],e,s,gg)
var cRPB=_oz(z,29,e,s,gg)
_(fQPB,cRPB)
_(tKPB,fQPB)
_(aJPB,tKPB)
var hSPB=_mz(z,'view',['bind:tap',30,'class',1,'hidden',2],[],e,s,gg)
var oTPB=_oz(z,33,e,s,gg)
_(hSPB,oTPB)
_(aJPB,hSPB)
var cUPB=_mz(z,'form',['reportSubmit',-1,'bindsubmit',34],[],e,s,gg)
var oVPB=_mz(z,'button',['class',35,'formType',1,'type',2],[],e,s,gg)
var lWPB=_oz(z,38,e,s,gg)
_(oVPB,lWPB)
_(cUPB,oVPB)
_(aJPB,cUPB)
_(cGPB,aJPB)
_(cZOB,cGPB)
_(r,cZOB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/submit/index.wxml'] = [$gwx97_XC_62, './train/pages/grab-submit/components/submit/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/submit/index.wxml'] = $gwx97_XC_62( './train/pages/grab-submit/components/submit/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-submit/components/submit/index.wxss'] = setCssToHead([".",[1],"submit-area-wrapper{background:#fff;height:calc(env(safe-area-inset-bottom) / 2 + ",[0,122],");height:calc(constant(safe-area-inset-bottom) / 2 + ",[0,122],");position:relative}\n.",[1],"submit-area-wrapper-tips{height:calc(env(safe-area-inset-bottom) / 2 + ",[0,182],");height:calc(constant(safe-area-inset-bottom) / 2 + ",[0,182],")}\n.",[1],"student-tips{align-items:center;background-color:#fff8d9;color:#8e3c12;display:flex;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;height:",[0,60],";justify-content:flex-start;padding-left:",[0,24],";width:100%}\n.",[1],"submit-area{box-sizing:border-box;height:",[0,122],";padding:",[0,16]," ",[0,20],";position:relative}\n.",[1],"submit-area::before{border-top:1px solid #e6e6e6;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n.",[1],"submit-btn{background:linear-gradient(90deg,#ffa333,#ff8f36);border-radius:",[0,6],";color:#fff;font-size:",[0,34],";height:",[0,90],";letter-spacing:0;line-height:",[0,90],";width:100%}\n.",[1],"submit-pay{align-items:center;display:flex;width:100%}\n.",[1],"submit-pay \x3e .",[1],"price{color:#ff6838;flex:1;font-size:",[0,30],";padding-right:",[0,24],";vertical-align:text-bottom}\n.",[1],"submit-pay \x3e .",[1],"price .",[1],"num{font-size:",[0,54],"}\n.",[1],"submit-pay \x3e .",[1],"price \x3e .",[1],"voucher{color:#999;font-size:",[0,24],";letter-spacing:0}\n.",[1],"submit-pay \x3e .",[1],"toggle-detail{color:#999;font-size:",[0,24],"}\n.",[1],"submit-pay .",[1],"submit-btn{margin-left:",[0,24],";width:",[0,262],"}\n.",[1],"submit-area-wrapper .",[1],"arrow{padding-right:",[0,30],";position:relative}\n.",[1],"submit-area-wrapper .",[1],"arrow::before{border-bottom:",[0,2]," solid #b2b2b2;border-right:",[0,2]," solid #b2b2b2;content:\x22\x22;display:block;height:",[0,12],";position:absolute;right:",[0,6],";top:50%;transform-origin:75% 75%;transition-duration:.3s;width:",[0,12],"}\n.",[1],"submit-area-wrapper .",[1],"arrow.",[1],"up::before{transform:translateY(-75%) rotate(-135deg)}\n.",[1],"submit-area-wrapper .",[1],"arrow.",[1],"down::before{transform:translateY(-75%) rotate(45deg)}\n.",[1],"submit-area-wrapper .",[1],"detail-modal{-webkit-overflow-scrolling:touch;bottom:calc(env(safe-area-inset-bottom) / 2 + ",[0,122],");bottom:calc(constant(safe-area-inset-bottom) / 2 + ",[0,122],");left:0;overflow:hidden;position:fixed;right:0;top:0;z-index:1234}\n.",[1],"submit-area-wrapper .",[1],"detail-modal \x3e .",[1],"mask{background:rgba(0,0,0,.6);bottom:0;left:0;position:absolute;right:0;top:0;z-index:0}\n.",[1],"submit-area-wrapper .",[1],"detail-list{background-color:#fff;box-sizing:border-box;left:0;padding-left:",[0,24],";position:absolute;top:100%;transition:transform .3s;width:100%;z-index:1}\n.",[1],"submit-area-wrapper .",[1],"detail-list.",[1],"show{transform:translate3d(0,-100%,0)}\n.",[1],"submit-area-wrapper .",[1],"detail-item{align-items:center;box-sizing:border-box;display:flex;height:",[0,92],";justify-content:space-between;line-height:",[0,92],";padding-right:",[0,24],";position:relative;width:100%}\n.",[1],"submit-area-wrapper .",[1],"detail-item + .",[1],"detail-item::before{border-top:1px solid #e6e6e6;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n",],undefined,{path:"./train/pages/grab-submit/components/submit/index.wxss"});
}$gwx97_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_63 || [];
function gz$gwx97_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleTap'])
Z([3,'t-cell link'])
Z([[7],[3,'hidden']])
Z([3,'t-cell-label'])
Z([3,'iconfont icon-juan'])
Z([a,[1,'优惠'],[3,' ']])
Z([3,'voucher-right'])
Z([[6],[[7],[3,'view']],[3,'class']])
Z([a,[[6],[[7],[3,'view']],[3,'label']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_63=true;
var x=['./train/pages/grab-submit/components/voucher/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_63_1()
var tYPB=_mz(z,'view',['bind:tap',0,'class',1,'hidden',1],[],e,s,gg)
var eZPB=_n('view')
_rz(z,eZPB,'class',3,e,s,gg)
var b1PB=_n('text')
_rz(z,b1PB,'class',4,e,s,gg)
_(eZPB,b1PB)
var o2PB=_oz(z,5,e,s,gg)
_(eZPB,o2PB)
_(tYPB,eZPB)
var x3PB=_n('view')
_rz(z,x3PB,'class',6,e,s,gg)
var o4PB=_n('text')
_rz(z,o4PB,'class',7,e,s,gg)
var f5PB=_oz(z,8,e,s,gg)
_(o4PB,f5PB)
_(x3PB,o4PB)
_(tYPB,x3PB)
_(r,tYPB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/voucher/index.wxml'] = [$gwx97_XC_63, './train/pages/grab-submit/components/voucher/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/voucher/index.wxml'] = $gwx97_XC_63( './train/pages/grab-submit/components/voucher/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-submit/components/voucher/index.wxss'] = setCssToHead([".",[1],"voucher-right{color:#999;display:flex;flex:1;font-size:",[0,30],";justify-content:flex-end}\n.",[1],"icon-juan{color:#ff9a14;margin-right:",[0,12],"}\n.",[1],"voucher-right .",[1],"select{color:var(--active-color)}\n.",[1],"voucher-right .",[1],"no-select{color:#ff6838}\n",],undefined,{path:"./train/pages/grab-submit/components/voucher/index.wxss"});
}$gwx97_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_64 || [];
function gz$gwx97_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'full-page bg grab-submit-page'])
Z([3,'scroll-box'])
Z([[7],[3,'ticketDates']])
Z([[7],[3,'isStudent']])
Z([[7],[3,'ticketInfo']])
Z([3,'child-ticket-tips'])
Z([[2,'!'],[[7],[3,'selectedChildPassengerCount']]])
Z([3,'儿童票暂收取成人票价，出票后退还差额'])
Z([3,'handleLogin'])
Z([[7],[3,'account12306']])
Z(z[9])
Z([3,'handlePassengerSelect'])
Z([3,'handlePassengerNeedRefresh'])
Z([[6],[[7],[3,'studentChildrenTips']],[3,'childrenAddAdultTip']])
Z([[7],[3,'isNotStudentDiscountSeat']])
Z(z[3])
Z([[7],[3,'selectedPassengers']])
Z(z[4])
Z([3,'t-cell'])
Z([3,'t-cell-label'])
Z([3,'联系手机'])
Z([3,'t-cell-fill'])
Z([3,'handlePhoneInput'])
Z([3,'11'])
Z([3,'接收抢票成功短信'])
Z([3,'color:#999'])
Z([3,'number'])
Z([[7],[3,'phone']])
Z([3,'handleSpeedUpLevelChange'])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'selectedPassengers']],[3,'length']]],[[6],[[7],[3,'speedTraceInfo']],[3,'name']]],[[2,'!=='],[[6],[[7],[3,'payWay']],[3,'type']],[1,2]]])
Z([[7],[3,'speedUpLevel']])
Z([[7],[3,'speedUpPackConfig']])
Z([[7],[3,'speedUpPackItems']])
Z([[7],[3,'speedUpPackLevels']])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'selectedPassengers']],[3,'length']]],[[2,'!'],[[6],[[7],[3,'speedTraceInfo']],[3,'name']]]])
Z([[7],[3,'speedTraceInfo']])
Z([[2,'||'],[[6],[[7],[3,'speedUpLevel']],[3,'name']],[1,'']])
Z([3,'handlePayWayChange'])
Z([[7],[3,'payChannel']])
Z([[7],[3,'payWay']])
Z([3,'handleVoucherTap'])
Z([[7],[3,'voucherFlag']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'vouchers']],[3,'length']],[1,0]],[[2,'==='],[[6],[[7],[3,'selectedPassengers']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'voucherType']],[3,'typeTitle']])
Z([[2,'>='],[[2,'*'],[[7],[3,'ticketsPrice']],[1,100]],[[2,'||'],[[6],[[7],[3,'voucher']],[3,'minMoney']],[1,0]]])
Z([[7],[3,'voucher']])
Z([3,'handleSubmit'])
Z([[7],[3,'hasStudentTicket']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'selectedPassengers']],[3,'length']]]])
Z([[2,'==='],[[6],[[7],[3,'payWay']],[3,'type']],[1,2]])
Z([[7],[3,'payDetail']])
Z([[7],[3,'payPrice']])
Z([[6],[[7],[3,'studentChildrenTips']],[3,'studentHighPriceTip']])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'voucher']],[3,'value']],[[2,'>='],[[2,'*'],[[7],[3,'ticketsPrice']],[1,100]],[[6],[[7],[3,'voucher']],[3,'minMoney']]]],[[6],[[7],[3,'voucher']],[3,'value_f']]],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_64=true;
var x=['./train/pages/grab-submit/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_64_1()
var h7PB=_n('view')
_rz(z,h7PB,'class',0,e,s,gg)
var o8PB=_n('view')
_rz(z,o8PB,'class',1,e,s,gg)
var c9PB=_mz(z,'submit-header',['dates',2,'isStudent',1,'ticketInfo',2],[],e,s,gg)
_(o8PB,c9PB)
var o0PB=_mz(z,'view',['class',5,'hidden',1],[],e,s,gg)
var lAQB=_n('text')
var aBQB=_oz(z,7,e,s,gg)
_(lAQB,aBQB)
_(o0PB,lAQB)
_(o8PB,o0PB)
var tCQB=_mz(z,'submit-12306',['bind:login',8,'username',1],[],e,s,gg)
_(o8PB,tCQB)
var eDQB=_mz(z,'submit-passenger',['account12306',10,'bind:change',1,'bind:refresh',2,'childrenAddAdultTip',3,'isNotStudentDiscountSeat',4,'isStudent',5,'selectedPassengers',6,'ticketInfo',7],[],e,s,gg)
_(o8PB,eDQB)
var bEQB=_n('view')
_rz(z,bEQB,'class',18,e,s,gg)
var oFQB=_n('view')
_rz(z,oFQB,'class',19,e,s,gg)
var xGQB=_oz(z,20,e,s,gg)
_(oFQB,xGQB)
_(bEQB,oFQB)
var oHQB=_n('view')
_rz(z,oHQB,'class',21,e,s,gg)
var fIQB=_mz(z,'input',['bindinput',22,'maxlength',1,'placeholder',2,'placeholderStyle',3,'type',4,'value',5],[],e,s,gg)
_(oHQB,fIQB)
_(bEQB,oHQB)
_(o8PB,bEQB)
var cJQB=_mz(z,'submit-acceleration',['bind:change',28,'hidden',1,'speedUpLevel',2,'speedUpPackConfig',3,'speedUpPackItems',4,'speedUpPackLevels',5],[],e,s,gg)
_(o8PB,cJQB)
var hKQB=_mz(z,'submit-speed-trace',['hidden',34,'speedTraceInfo',1,'speedUpLevelName',2],[],e,s,gg)
_(o8PB,hKQB)
var oLQB=_mz(z,'submit-pay-way',['bind:change',37,'payChannel',1,'payWay',2],[],e,s,gg)
_(o8PB,oLQB)
var cMQB=_mz(z,'submit-voucher',['bind:ontap',40,'flag',1,'hidden',2,'typeTitle',3,'validate',4,'voucher',5],[],e,s,gg)
_(o8PB,cMQB)
_(h7PB,o8PB)
var oNQB=_mz(z,'submit-btn',['bind:submit',46,'hasStudentTicket',1,'hasTicket',2,'isPayFirst',3,'payDetail',4,'payPrice',5,'studentHighPriceTip',6,'voucherPrice',7],[],e,s,gg)
_(h7PB,oNQB)
_(r,h7PB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/index.wxml'] = [$gwx97_XC_64, './train/pages/grab-submit/index.wxml'];else __wxAppCode__['train/pages/grab-submit/index.wxml'] = $gwx97_XC_64( './train/pages/grab-submit/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-submit/index.wxss'] = setCssToHead([[2,"./train/scss/base.wxss"],[2,"./train/scss/fonts/iconfont.wxss"],".",[1],"grab-submit-page{padding-bottom:0;padding-top:0}\n.",[1],"child-ticket-tips{background-color:#ffe5d9;box-sizing:border-box;color:#ff7331;font-family:PingFangSC-Regular;font-size:12px;height:37px;letter-spacing:0;line-height:37px;padding-left:20px;text-align:left;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/grab-submit/index.wxss:1:3551)",{path:"./train/pages/grab-submit/index.wxss"});
}$gwx97_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_65 || [];
function gz$gwx97_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-page'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_65=true;
var x=['./train/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_65_1()
var aPQB=_n('view')
_rz(z,aPQB,'class',0,e,s,gg)
_(r,aPQB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/index/index.wxml'] = [$gwx97_XC_65, './train/pages/index/index.wxml'];else __wxAppCode__['train/pages/index/index.wxml'] = $gwx97_XC_65( './train/pages/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/index/index.wxss'] = setCssToHead([".",[1],"empty-page{background-color:#fff;height:100vh;width:100vw}\n",],undefined,{path:"./train/pages/index/index.wxss"});
}$gwx97_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_66 || [];
function gz$gwx97_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'license-12306-page'])
Z([3,'license-12306-list'])
Z([a,[3,'padding: 40rpx 48rpx '],[[2,'+'],[[7],[3,'safeAreaHeight']],[1,20]],[3,'rpx']])
Z([[7],[3,'listText']])
Z([3,'index'])
Z([3,'license-12306-item'])
Z([a,[[7],[3,'item']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_66=true;
var x=['./train/pages/license-12306/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_66_1()
var eRQB=_n('view')
_rz(z,eRQB,'class',0,e,s,gg)
var bSQB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oTQB=_v()
_(bSQB,oTQB)
var xUQB=function(fWQB,oVQB,cXQB,gg){
var oZQB=_n('view')
_rz(z,oZQB,'class',5,fWQB,oVQB,gg)
var c1QB=_n('text')
var o2QB=_oz(z,6,fWQB,oVQB,gg)
_(c1QB,o2QB)
_(oZQB,c1QB)
_(cXQB,oZQB)
return cXQB
}
oTQB.wxXCkey=2
_2z(z,3,xUQB,e,s,gg,oTQB,'item','index','index')
_(eRQB,bSQB)
_(r,eRQB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/license-12306/index.wxml'] = [$gwx97_XC_66, './train/pages/license-12306/index.wxml'];else __wxAppCode__['train/pages/license-12306/index.wxml'] = $gwx97_XC_66( './train/pages/license-12306/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/license-12306/index.wxss'] = setCssToHead([".",[1],"license-12306-page{background-color:#fff;height:100%;position:relative;width:100%}\n.",[1],"license-12306-list{color:#666;font-size:",[0,28],";letter-spacing:0;line-height:1.4;padding:",[0,40]," ",[0,48]," calc(",[0,40]," + constant(safe-area-inset-bottom))}\n.",[1],"license-12306-item{margin-bottom:",[0,56],"}\n",],undefined,{path:"./train/pages/license-12306/index.wxss"});
}$gwx97_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_67 || [];
function gz$gwx97_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'license-withhold-page'])
Z([3,'license-withhold-list'])
Z([[7],[3,'listText']])
Z([3,'index'])
Z([3,'license-withhold-item'])
Z([[6],[[7],[3,'item']],[3,'normalText']])
Z([a,[[6],[[7],[3,'item']],[3,'normalText']]])
Z([[6],[[7],[3,'item']],[3,'boldTextBack']])
Z([3,'bold'])
Z([a,[[6],[[7],[3,'item']],[3,'boldTextBack']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_67=true;
var x=['./train/pages/license-withhold/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_67_1()
var a4QB=_n('view')
_rz(z,a4QB,'class',0,e,s,gg)
var t5QB=_n('view')
_rz(z,t5QB,'class',1,e,s,gg)
var e6QB=_v()
_(t5QB,e6QB)
var b7QB=function(x9QB,o8QB,o0QB,gg){
var cBRB=_n('view')
_rz(z,cBRB,'class',4,x9QB,o8QB,gg)
var hCRB=_v()
_(cBRB,hCRB)
if(_oz(z,5,x9QB,o8QB,gg)){hCRB.wxVkey=1
var cERB=_n('text')
var oFRB=_oz(z,6,x9QB,o8QB,gg)
_(cERB,oFRB)
_(hCRB,cERB)
}
var oDRB=_v()
_(cBRB,oDRB)
if(_oz(z,7,x9QB,o8QB,gg)){oDRB.wxVkey=1
var lGRB=_n('text')
_rz(z,lGRB,'class',8,x9QB,o8QB,gg)
var aHRB=_oz(z,9,x9QB,o8QB,gg)
_(lGRB,aHRB)
_(oDRB,lGRB)
}
hCRB.wxXCkey=1
oDRB.wxXCkey=1
_(o0QB,cBRB)
return o0QB
}
e6QB.wxXCkey=2
_2z(z,2,b7QB,e,s,gg,e6QB,'item','index','index')
_(a4QB,t5QB)
_(r,a4QB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/license-withhold/index.wxml'] = [$gwx97_XC_67, './train/pages/license-withhold/index.wxml'];else __wxAppCode__['train/pages/license-withhold/index.wxml'] = $gwx97_XC_67( './train/pages/license-withhold/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/license-withhold/index.wxss'] = setCssToHead([".",[1],"license-withhold-page{background-color:#fff;height:100%;overflow:hidden auto;position:relative;width:100%}\n.",[1],"license-withhold-list{color:rgba(0,0,0,.72);font-family:PingFangSC-Regular;font-size:",[0,30],";line-height:",[0,40],";padding:",[0,40]," ",[0,48],"}\n.",[1],"license-withhold-item{padding-left:",[0,18],";position:relative}\n.",[1],"license-withhold-item::before{background-color:rgba(0,0,0,.84);border-radius:",[0,8],";content:\x22\x22;display:block;height:",[0,8],";left:0;position:absolute;top:",[0,14],";width:",[0,8],"}\n.",[1],"license-withhold-item{margin-bottom:",[0,20],"}\n.",[1],"license-withhold-item .",[1],"bold{font-weight:700}\n",],undefined,{path:"./train/pages/license-withhold/index.wxss"});
}$gwx97_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_68 || [];
function gz$gwx97_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'list '],[[2,'?:'],[[6],[[7],[3,'tipsInfo']],[3,'desc']],[1,'list-mt'],[1,'']]])
Z([[7],[3,'isLoaded']])
Z([3,'#FFF0F0'])
Z([3,'#B8605F'])
Z([[6],[[7],[3,'tipsInfo']],[3,'desc']])
Z([3,'idx'])
Z([3,'traincode'])
Z([[7],[3,'traincodes']])
Z([3,'unique'])
Z([3,'clickTrainCodeHandler'])
Z([3,'list-item'])
Z([[7],[3,'idx']])
Z([3,'ticket-station'])
Z([3,'from-station'])
Z([3,'station-name'])
Z([a,[[6],[[7],[3,'traincode']],[3,'from_station_name']]])
Z([a,[3,'station-time '],[[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,0]],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,1]]],[1,'strong-font'],[1,'']]])
Z([a,[3,' '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'traincode']],[3,'start_time']],[[2,'!=='],[[6],[[7],[3,'traincode']],[3,'start_time']],[[6],[[7],[3,'traincode']],[3,'arrive_time']]]],[[6],[[7],[3,'traincode']],[3,'start_time']],[1,'--:--']],[3,' ']])
Z([3,'station-traincode'])
Z([a,[[6],[[7],[3,'traincode']],[3,'train_code']]])
Z([3,'list-arrow-image'])
Z([3,'https://p0.meituan.net/travelcube/4e165dcb95b639a2d983313d1cdb56c6156.png@108w_6h_80q'])
Z([[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,2]],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,3]]],[1,'strong-font'],[1,'']])
Z([a,z[17][1],[[6],[[7],[3,'traincode']],[3,'runTime']],z[17][1]])
Z([3,'to-station'])
Z(z[14])
Z([a,[[6],[[7],[3,'traincode']],[3,'to_station_name']]])
Z([3,'station-time'])
Z([a,z[17][1],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'traincode']],[3,'arrive_time']],[[6],[[7],[3,'traincode']],[3,'start_time']]],[[2,'!=='],[[6],[[7],[3,'traincode']],[3,'start_time']],[[6],[[7],[3,'traincode']],[3,'arrive_time']]]],[[6],[[7],[3,'traincode']],[3,'arrive_time']],[1,'--:--']],z[17][1]])
Z([3,'ticket-right'])
Z([3,'ticket-price'])
Z([[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'isMoney']])
Z([3,'¥'])
Z([[2,'?:'],[[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'isMoney']],[1,'ticket-price-num'],[1,'warning-font']])
Z([a,z[17][1],[[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'showPriceText']],z[17][1]])
Z([[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'discountText']])
Z([3,'train-tag ticket-tag'])
Z([a,z[17][1],[[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'discountText']],z[17][1]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'isShowSeat']],[[2,'!=='],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'code']],[1,1]]])
Z([3,'ticket-num'])
Z([3,'sidx'])
Z([3,'seat'])
Z([[6],[[7],[3,'traincode']],[3,'seats']])
Z(z[8])
Z([[2,'&&'],[[2,'<'],[[7],[3,'sidx']],[1,4]],[[2,'!=='],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'code']],[1,1]]])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'>='],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[[7],[3,'yupiaoThreshold']]]])
Z([a,z[17][1],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[3,' 有 ']])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'<'],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[[7],[3,'yupiaoThreshold']]]],[[2,'>'],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[1,0]]])
Z([a,z[17][1],z[46][2],z[17][1],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],z[17][1]])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'<'],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[[7],[3,'yupiaoThreshold']]]],[[2,'<='],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[1,0]]])
Z([a,z[17][1],z[46][2],z[17][1]])
Z([3,'ticket-num-item-no-data'])
Z([3,' 抢'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'==='],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[1,0]]])
Z([a,z[17][1],z[46][2],z[17][1]])
Z(z[51])
Z(z[52])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'>'],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[1,0]]])
Z([a,z[17][1],z[46][2],z[46][3]])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'code']],[1,1]],[[2,'==='],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'code']],[1,2]]])
Z([3,'ticket-num warning-font no-ticket'])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'bottomText']],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'text']]]])
Z([[2,'==='],[[7],[3,'qiangpiaoStatus']],[1,true]])
Z([3,'go-qiangpiao'])
Z([3,'去抢票'])
Z([3,'safe-area'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_68=true;
var x=['./train/pages/list/components/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_68_1()
var eJRB=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var bKRB=_mz(z,'t-tips',['backgroundColor',2,'color',1,'content',2],[],e,s,gg)
_(eJRB,bKRB)
var oLRB=_v()
_(eJRB,oLRB)
var xMRB=function(fORB,oNRB,cPRB,gg){
var oRRB=_mz(z,'view',['bindtap',9,'class',1,'data-index',2],[],fORB,oNRB,gg)
var oTRB=_n('view')
_rz(z,oTRB,'class',12,fORB,oNRB,gg)
var lURB=_n('view')
_rz(z,lURB,'class',13,fORB,oNRB,gg)
var aVRB=_n('view')
_rz(z,aVRB,'class',14,fORB,oNRB,gg)
var tWRB=_oz(z,15,fORB,oNRB,gg)
_(aVRB,tWRB)
_(lURB,aVRB)
var eXRB=_n('view')
_rz(z,eXRB,'class',16,fORB,oNRB,gg)
var bYRB=_oz(z,17,fORB,oNRB,gg)
_(eXRB,bYRB)
_(lURB,eXRB)
_(oTRB,lURB)
var oZRB=_n('view')
_rz(z,oZRB,'class',18,fORB,oNRB,gg)
var x1RB=_n('view')
var o2RB=_oz(z,19,fORB,oNRB,gg)
_(x1RB,o2RB)
_(oZRB,x1RB)
var f3RB=_mz(z,'image',['class',20,'src',1],[],fORB,oNRB,gg)
_(oZRB,f3RB)
var c4RB=_n('view')
_rz(z,c4RB,'class',22,fORB,oNRB,gg)
var h5RB=_oz(z,23,fORB,oNRB,gg)
_(c4RB,h5RB)
_(oZRB,c4RB)
_(oTRB,oZRB)
var o6RB=_n('view')
_rz(z,o6RB,'class',24,fORB,oNRB,gg)
var c7RB=_n('view')
_rz(z,c7RB,'class',25,fORB,oNRB,gg)
var o8RB=_oz(z,26,fORB,oNRB,gg)
_(c7RB,o8RB)
_(o6RB,c7RB)
var l9RB=_n('view')
_rz(z,l9RB,'class',27,fORB,oNRB,gg)
var a0RB=_oz(z,28,fORB,oNRB,gg)
_(l9RB,a0RB)
_(o6RB,l9RB)
_(oTRB,o6RB)
var tASB=_n('view')
_rz(z,tASB,'class',29,fORB,oNRB,gg)
var bCSB=_n('view')
_rz(z,bCSB,'class',30,fORB,oNRB,gg)
var oDSB=_v()
_(bCSB,oDSB)
if(_oz(z,31,fORB,oNRB,gg)){oDSB.wxVkey=1
var xESB=_n('text')
var oFSB=_oz(z,32,fORB,oNRB,gg)
_(xESB,oFSB)
_(oDSB,xESB)
}
var fGSB=_n('text')
_rz(z,fGSB,'class',33,fORB,oNRB,gg)
var cHSB=_oz(z,34,fORB,oNRB,gg)
_(fGSB,cHSB)
_(bCSB,fGSB)
oDSB.wxXCkey=1
_(tASB,bCSB)
var eBSB=_v()
_(tASB,eBSB)
if(_oz(z,35,fORB,oNRB,gg)){eBSB.wxVkey=1
var hISB=_n('view')
_rz(z,hISB,'class',36,fORB,oNRB,gg)
var oJSB=_oz(z,37,fORB,oNRB,gg)
_(hISB,oJSB)
_(eBSB,hISB)
}
eBSB.wxXCkey=1
_(oTRB,tASB)
_(oRRB,oTRB)
var cSRB=_v()
_(oRRB,cSRB)
if(_oz(z,38,fORB,oNRB,gg)){cSRB.wxVkey=1
var cKSB=_n('view')
_rz(z,cKSB,'class',39,fORB,oNRB,gg)
var oLSB=_v()
_(cKSB,oLSB)
var lMSB=function(tOSB,aNSB,ePSB,gg){
var oRSB=_v()
_(ePSB,oRSB)
if(_oz(z,44,tOSB,aNSB,gg)){oRSB.wxVkey=1
var xSSB=_n('text')
var oTSB=_v()
_(xSSB,oTSB)
if(_oz(z,45,tOSB,aNSB,gg)){oTSB.wxVkey=1
var cYSB=_n('text')
var oZSB=_oz(z,46,tOSB,aNSB,gg)
_(cYSB,oZSB)
_(oTSB,cYSB)
}
var fUSB=_v()
_(xSSB,fUSB)
if(_oz(z,47,tOSB,aNSB,gg)){fUSB.wxVkey=1
var l1SB=_n('text')
var a2SB=_oz(z,48,tOSB,aNSB,gg)
_(l1SB,a2SB)
_(fUSB,l1SB)
}
var cVSB=_v()
_(xSSB,cVSB)
if(_oz(z,49,tOSB,aNSB,gg)){cVSB.wxVkey=1
var t3SB=_n('text')
var e4SB=_oz(z,50,tOSB,aNSB,gg)
_(t3SB,e4SB)
var b5SB=_n('text')
_rz(z,b5SB,'class',51,tOSB,aNSB,gg)
var o6SB=_oz(z,52,tOSB,aNSB,gg)
_(b5SB,o6SB)
_(t3SB,b5SB)
_(cVSB,t3SB)
}
var hWSB=_v()
_(xSSB,hWSB)
if(_oz(z,53,tOSB,aNSB,gg)){hWSB.wxVkey=1
var x7SB=_n('text')
var o8SB=_oz(z,54,tOSB,aNSB,gg)
_(x7SB,o8SB)
var f9SB=_n('text')
_rz(z,f9SB,'class',55,tOSB,aNSB,gg)
var c0SB=_oz(z,56,tOSB,aNSB,gg)
_(f9SB,c0SB)
_(x7SB,f9SB)
_(hWSB,x7SB)
}
var oXSB=_v()
_(xSSB,oXSB)
if(_oz(z,57,tOSB,aNSB,gg)){oXSB.wxVkey=1
var hATB=_n('text')
var oBTB=_oz(z,58,tOSB,aNSB,gg)
_(hATB,oBTB)
_(oXSB,hATB)
}
oTSB.wxXCkey=1
fUSB.wxXCkey=1
cVSB.wxXCkey=1
hWSB.wxXCkey=1
oXSB.wxXCkey=1
_(oRSB,xSSB)
}
oRSB.wxXCkey=1
return ePSB
}
oLSB.wxXCkey=2
_2z(z,42,lMSB,fORB,oNRB,gg,oLSB,'seat','sidx','unique')
_(cSRB,cKSB)
}
else if(_oz(z,59,fORB,oNRB,gg)){cSRB.wxVkey=2
var cCTB=_n('view')
_rz(z,cCTB,'class',60,fORB,oNRB,gg)
var lETB=_n('text')
var aFTB=_oz(z,61,fORB,oNRB,gg)
_(lETB,aFTB)
_(cCTB,lETB)
var oDTB=_v()
_(cCTB,oDTB)
if(_oz(z,62,fORB,oNRB,gg)){oDTB.wxVkey=1
var tGTB=_n('view')
_rz(z,tGTB,'class',63,fORB,oNRB,gg)
var eHTB=_oz(z,64,fORB,oNRB,gg)
_(tGTB,eHTB)
_(oDTB,tGTB)
}
oDTB.wxXCkey=1
_(cSRB,cCTB)
}
cSRB.wxXCkey=1
_(cPRB,oRRB)
return cPRB
}
oLRB.wxXCkey=4
_2z(z,7,xMRB,e,s,gg,oLRB,'traincode','idx','unique')
var bITB=_n('view')
_rz(z,bITB,'class',65,e,s,gg)
_(eJRB,bITB)
_(r,eJRB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/list/components/list/index.wxml'] = [$gwx97_XC_68, './train/pages/list/components/list/index.wxml'];else __wxAppCode__['train/pages/list/components/list/index.wxml'] = $gwx97_XC_68( './train/pages/list/components/list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/list/components/list/index.wxss'] = setCssToHead(["body,body{background-color:#f4f4f4;height:100%}\nwx-button{margin:0;padding:0}\nwx-button,wx-button:after,wx-image{border:0}\nwx-image{margin:0;padding:0;vertical-align:middle}\n.",[1],"tc{text-align:center}\n.",[1],"train-tag{box-sizing:border-box;color:#ff7710;display:inline-block;font-size:",[0,24],";height:",[0,36],";line-height:",[0,36],";padding:0 ",[0,10],";position:relative}\n.",[1],"train-tag::after{border:",[0,2]," solid rgba(255,119,16,.6);border-radius:",[0,8],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n@media (-webkit-min-device-pixel-ratio:1){.",[1],"train-tag::after{border-width:",[0,4],"}\n}@media (-webkit-min-device-pixel-ratio:2){.",[1],"train-tag::after{border-width:",[0,3],"}\n}@media (-webkit-min-device-pixel-ratio:3){.",[1],"train-tag::after{border-width:",[0,1],"}\n}.",[1],"list{margin-top:",[0,98],";padding-bottom:",[0,98],"}\n.",[1],"safe-area{height:calc(env(safe-area-inset-bottom) / 2);height:calc(constant(safe-area-inset-bottom) / 2)}\n.",[1],"list.",[1],"list-mt{margin-top:",[0,88],"}\n.",[1],"list .",[1],"list-item{background:#fff;border-radius:4px;margin:",[0,12],";padding:",[0,24]," ",[0,24]," 0}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station{display:flex;line-height:1;padding-bottom:",[0,24],"}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"from-station,.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"to-station{flex:1}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"station-traincode,.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"ticket-price{flex:1.34}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"station-traincode{color:#888;font-size:",[0,24],";text-align:center}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"station-traincode .",[1],"list-arrow-image{height:",[0,6],";margin:",[0,8]," 0 ",[0,12],";width:",[0,106],"}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"ticket-right,.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"to-station{text-align:right}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"ticket-right{width:",[0,192],"}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"station-name{color:#353535;font-size:",[0,30],";padding-bottom:",[0,16],"}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"station-time{color:#000;font-size:",[0,40],";font-weight:700}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"ticket-price{color:#ff7710;font-size:",[0,26],";font-weight:700}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"ticket-price .",[1],"ticket-price-num{font-size:",[0,40],";font-weight:700}\n.",[1],"list .",[1],"list-item .",[1],"ticket-num{border-top:1px dashed #cfcfcf;color:#353535;font-size:",[0,22],";padding:",[0,24]," 0}\n.",[1],"list .",[1],"list-item .",[1],"ticket-num \x3e wx-text:not(:first-child){margin-left:",[0,32],"}\n.",[1],"list .",[1],"list-item .",[1],"ticket-num .",[1],"ticket-num-item-no-data{color:#ff2727}\n.",[1],"list .",[1],"list-item .",[1],"no-ticket{align-items:center;display:flex;justify-content:space-between;padding:",[0,12]," 0;text-align:left}\n.",[1],"list .",[1],"list-item .",[1],"go-qiangpiao{background:#ff7710;border-radius:",[0,4],";color:#fff;font-size:",[0,24],";height:",[0,46],";letter-spacing:0;line-height:",[0,46],";text-align:center;width:",[0,96],"}\n.",[1],"list .",[1],"list-item .",[1],"warning-font{color:#888;font-size:",[0,26],";font-weight:400}\n.",[1],"list .",[1],"list-item .",[1],"warning-top{margin-top:",[0,26],"}\n.",[1],"list .",[1],"list-item .",[1],"strong-font{color:#f24e4c!important}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/list/components/list/index.wxss:1:2218)",{path:"./train/pages/list/components/list/index.wxss"});
}$gwx97_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_69 || [];
function gz$gwx97_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'no-data'])
Z([3,'no-data-image'])
Z([3,'http://p1.meituan.net/codeman/38749faa8cd71e7849f05893812f48d523347.jpg'])
Z([3,'no-data-dec'])
Z([a,[3,' 抱歉，没有找到'],[[6],[[7],[3,'currentSearch']],[3,'from_station_name']],[3,'-'],[[6],[[7],[3,'currentSearch']],[3,'to_station_name']],[3,'相关的车次 ']])
Z([3,'no-data-time'])
Z([a,[[7],[3,'noDataTime']]])
Z([3,' 秒后自动返回 '])
Z([3,'backToIndexHandler'])
Z([3,'no-data-btn'])
Z([3,'更换查询条件'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_69=true;
var x=['./train/pages/list/components/no-data/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_69_1()
var xKTB=_n('view')
_rz(z,xKTB,'class',0,e,s,gg)
var oLTB=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(xKTB,oLTB)
var fMTB=_n('view')
_rz(z,fMTB,'class',3,e,s,gg)
var cNTB=_n('view')
var hOTB=_oz(z,4,e,s,gg)
_(cNTB,hOTB)
_(fMTB,cNTB)
var oPTB=_n('view')
var cQTB=_n('text')
_rz(z,cQTB,'class',5,e,s,gg)
var oRTB=_oz(z,6,e,s,gg)
_(cQTB,oRTB)
_(oPTB,cQTB)
var lSTB=_oz(z,7,e,s,gg)
_(oPTB,lSTB)
_(fMTB,oPTB)
_(xKTB,fMTB)
var aTTB=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
var tUTB=_oz(z,10,e,s,gg)
_(aTTB,tUTB)
_(xKTB,aTTB)
_(r,xKTB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/list/components/no-data/index.wxml'] = [$gwx97_XC_69, './train/pages/list/components/no-data/index.wxml'];else __wxAppCode__['train/pages/list/components/no-data/index.wxml'] = $gwx97_XC_69( './train/pages/list/components/no-data/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/list/components/no-data/index.wxss'] = setCssToHead([".",[1],"no-data{padding-top:",[0,300],"}\n.",[1],"no-data .",[1],"no-data-image{border-radius:50%;display:block;height:",[0,200],";margin:0 auto;width:",[0,200],"}\n.",[1],"no-data .",[1],"no-data-dec{color:#000;font-size:",[0,28],";line-height:",[0,40],";margin:",[0,64]," auto;text-align:center}\n.",[1],"no-data .",[1],"no-data-dec .",[1],"no-data-time{color:#f24e4c}\n.",[1],"no-data .",[1],"no-data-btn{border:1px solid #f24e4c;border-radius:",[0,10],";color:#f24e4c;font-size:",[0,32],";height:",[0,70],";line-height:",[0,70],";margin:0 auto;text-align:center;width:48%}\n",],undefined,{path:"./train/pages/list/components/no-data/index.wxss"});
}$gwx97_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_70 || [];
function gz$gwx97_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'catchtouchmove'])
Z([a,[3,'screen-select '],[[2,'?:'],[[6],[[7],[3,'screen']],[3,'isShowScreen']],[1,''],[1,'screen-select-animation']]])
Z([3,'operation-btn'])
Z([3,'resetFilterHandler'])
Z([a,[3,'reset-btn '],[[2,'?:'],[[6],[[7],[3,'screen']],[3,'isResetDisable']],[1,''],[1,'mainColor']]])
Z([3,' 重置 '])
Z([3,'confirmFilterHandler'])
Z([3,'confirm-btn'])
Z([3,'确认'])
Z([3,'fidx'])
Z([3,'filterItem'])
Z([[6],[[7],[3,'screen']],[3,'filter']])
Z([3,'unique'])
Z([3,'select-item'])
Z([3,'type-title'])
Z([a,[[6],[[7],[3,'filterItem']],[3,'title']]])
Z([3,'type-content'])
Z([3,'tidx'])
Z([3,'typeIndex'])
Z([[6],[[7],[3,'filterItem']],[3,'data']])
Z(z[12])
Z([3,'selectFilterHandler'])
Z([a,[3,'type-item type-item-border '],[[2,'?:'],[[6],[[7],[3,'typeIndex']],[3,'tempSelected']],[1,'type-item-select'],[1,'']]])
Z([[7],[3,'tidx']])
Z([[7],[3,'fidx']])
Z([a,[3,' '],[[6],[[7],[3,'typeIndex']],[3,'label']],[[2,'||'],[[6],[[7],[3,'typeIndex']],[3,'subLabel']],[1,'']],[3,' ']])
Z([3,'safe-area'])
Z([3,'screenHandler'])
Z(z[0])
Z([3,'mask'])
Z([[2,'!'],[[6],[[7],[3,'screen']],[3,'isShowScreen']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_70=true;
var x=['./train/pages/list/components/screen-select/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_70_1()
var bWTB=_n('view')
var oXTB=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var xYTB=_n('view')
_rz(z,xYTB,'class',2,e,s,gg)
var oZTB=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var f1TB=_oz(z,5,e,s,gg)
_(oZTB,f1TB)
_(xYTB,oZTB)
var c2TB=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var h3TB=_oz(z,8,e,s,gg)
_(c2TB,h3TB)
_(xYTB,c2TB)
_(oXTB,xYTB)
var o4TB=_v()
_(oXTB,o4TB)
var c5TB=function(l7TB,o6TB,a8TB,gg){
var e0TB=_n('view')
_rz(z,e0TB,'class',13,l7TB,o6TB,gg)
var bAUB=_n('view')
_rz(z,bAUB,'class',14,l7TB,o6TB,gg)
var oBUB=_oz(z,15,l7TB,o6TB,gg)
_(bAUB,oBUB)
_(e0TB,bAUB)
var xCUB=_n('view')
_rz(z,xCUB,'class',16,l7TB,o6TB,gg)
var oDUB=_v()
_(xCUB,oDUB)
var fEUB=function(hGUB,cFUB,oHUB,gg){
var oJUB=_mz(z,'view',['bindtap',21,'class',1,'data-index',2,'data-parent',3],[],hGUB,cFUB,gg)
var lKUB=_oz(z,25,hGUB,cFUB,gg)
_(oJUB,lKUB)
_(oHUB,oJUB)
return oHUB
}
oDUB.wxXCkey=2
_2z(z,19,fEUB,l7TB,o6TB,gg,oDUB,'typeIndex','tidx','unique')
_(e0TB,xCUB)
_(a8TB,e0TB)
return a8TB
}
o4TB.wxXCkey=2
_2z(z,11,c5TB,e,s,gg,o4TB,'filterItem','fidx','unique')
var aLUB=_n('view')
_rz(z,aLUB,'class',26,e,s,gg)
_(oXTB,aLUB)
_(bWTB,oXTB)
var tMUB=_mz(z,'view',['bindtap',27,'catchtouchmove',1,'class',2,'hidden',3],[],e,s,gg)
_(bWTB,tMUB)
_(r,bWTB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/list/components/screen-select/index.wxml'] = [$gwx97_XC_70, './train/pages/list/components/screen-select/index.wxml'];else __wxAppCode__['train/pages/list/components/screen-select/index.wxml'] = $gwx97_XC_70( './train/pages/list/components/screen-select/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/list/components/screen-select/index.wxss'] = setCssToHead([".",[1],"mask{background:#000;height:100%;opacity:.5;top:0;z-index:100}\n.",[1],"mask,.",[1],"screen-select{left:0;position:fixed;width:100%}\n.",[1],"screen-select{background:#fff;bottom:0;padding-bottom:",[0,48],";transition:all .15s ease-in-out;z-index:101}\n.",[1],"safe-area{height:calc(env(safe-area-inset-bottom) / 2);height:calc(constant(safe-area-inset-bottom) / 2)}\n.",[1],"screen-select .",[1],"mainColor{color:#f24e4c!important}\n.",[1],"screen-select .",[1],"operation-btn{border-bottom:1px solid #eee;box-sizing:border-box;font-size:",[0,30],";height:",[0,96],";line-height:",[0,96],"}\n.",[1],"screen-select .",[1],"operation-btn .",[1],"confirm-btn,.",[1],"screen-select .",[1],"operation-btn .",[1],"reset-btn{display:inline-block;height:100%;width:",[0,96],"}\n.",[1],"screen-select .",[1],"operation-btn .",[1],"reset-btn{color:#b2b2b2;padding-left:",[0,32],"}\n.",[1],"screen-select .",[1],"operation-btn .",[1],"confirm-btn{color:#f24e4c;float:right;padding-right:",[0,32],";text-align:right}\n.",[1],"screen-select .",[1],"select-item{line-height:1;padding:0 ",[0,32],"}\n.",[1],"screen-select .",[1],"select-item .",[1],"type-title{color:#888;font-size:",[0,28],";padding-top:",[0,47],"}\n.",[1],"screen-select .",[1],"select-item .",[1],"type-content{box-sizing:border-box;color:#353535;font-size:",[0,28],"}\n.",[1],"screen-select .",[1],"select-item .",[1],"type-content .",[1],"type-item{box-sizing:border-box;display:inline-block;height:",[0,60],";line-height:",[0,60],";margin-top:",[0,24],";text-align:center;vertical-align:middle;width:30%}\n.",[1],"screen-select .",[1],"select-item .",[1],"type-content .",[1],"type-item-border{border:1px solid #ccc;border-radius:",[0,6],"}\n.",[1],"screen-select .",[1],"select-item .",[1],"type-content .",[1],"type-item:not(:nth-child(3n)){margin-right:5%}\n.",[1],"screen-select .",[1],"select-item .",[1],"type-content .",[1],"type-item-select{background:#f24e4c;border:0;color:#fff}\n.",[1],"screen-select-animation{transform:translate(0,100%)}\n",],undefined,{path:"./train/pages/list/components/screen-select/index.wxss"});
}$gwx97_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_71 || [];
function gz$gwx97_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'screen-type-wrapper'])
Z([3,'screen-type'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,0]],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,1]]])
Z([3,'selectStartHandler'])
Z([3,'screen-type-item-bg'])
Z([3,'screen-type-item'])
Z([3,'selected'])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,0]],[1,'出发早'],[1,'出发晚']]])
Z([3,'start-screen-image'])
Z([1,'https://p0.meituan.net/travelcube/ac74d03caa49685172cc5499da3cb403444.png'])
Z(z[6])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,0]],[1,'晚'],[1,'早']]])
Z(z[8])
Z([1,'https://p0.meituan.net/travelcube/3edcbe5d7d0ad8c814916bb781a0f8c3632.png'])
Z([3,'selection-tag'])
Z(z[3])
Z([3,'screen-type-item-u'])
Z([3,'unselected'])
Z([3,'出发时间'])
Z(z[8])
Z([1,'https://p0.meituan.net/travelcube/82aadc9bb7c6620cc8a10f641a6674ee649.png'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,2]],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,3]]])
Z([3,'selectTimeHandler'])
Z(z[4])
Z(z[5])
Z(z[6])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,2]],[1,'耗时短'],[1,'耗时长']]])
Z(z[8])
Z(z[9])
Z(z[6])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,2]],[1,'长'],[1,'短']]])
Z(z[8])
Z(z[13])
Z(z[14])
Z(z[22])
Z(z[16])
Z(z[17])
Z([3,'行程耗时'])
Z(z[8])
Z(z[20])
Z([[6],[[7],[3,'screen']],[3,'isGCD']])
Z([3,'selectGCDHandler'])
Z(z[4])
Z(z[5])
Z(z[6])
Z([3,'高铁动车'])
Z(z[14])
Z(z[41])
Z(z[16])
Z(z[17])
Z(z[45])
Z([[2,'>'],[[6],[[7],[3,'screen']],[3,'screenCount']],[1,0]])
Z([3,'screenHandler'])
Z(z[4])
Z(z[5])
Z([[2,'?:'],[[2,'>'],[[6],[[7],[3,'screen']],[3,'screenCount']],[1,0]],[1,'selected'],[1,'unselected']])
Z([3,'筛选'])
Z([[2,'==='],[[6],[[7],[3,'screen']],[3,'screenCount']],[1,0]])
Z([3,'screen-screen-image'])
Z([1,'https://p0.meituan.net/travelcube/14e59770d25d4376b9f87097ff748747671.png'])
Z([3,'count'])
Z([3,''])
Z([3,'false'])
Z(z[62])
Z(z[62])
Z([a,[3,' '],[[6],[[7],[3,'screen']],[3,'screenCount']],[3,' ']])
Z(z[14])
Z(z[52])
Z(z[16])
Z(z[55])
Z(z[56])
Z(z[57])
Z(z[58])
Z(z[59])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[62])
Z(z[62])
Z([a,z[65][1],z[65][2],z[65][1]])
Z([3,'safe-area'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_71=true;
var x=['./train/pages/list/components/screen-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_71_1()
var bOUB=_n('view')
_rz(z,bOUB,'class',0,e,s,gg)
var oPUB=_n('view')
_rz(z,oPUB,'class',1,e,s,gg)
var xQUB=_v()
_(oPUB,xQUB)
if(_oz(z,2,e,s,gg)){xQUB.wxVkey=1
var hUUB=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var oVUB=_n('view')
_rz(z,oVUB,'class',5,e,s,gg)
var cWUB=_n('view')
_rz(z,cWUB,'class',6,e,s,gg)
var oXUB=_oz(z,7,e,s,gg)
_(cWUB,oXUB)
_(oVUB,cWUB)
var lYUB=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
_(oVUB,lYUB)
var aZUB=_n('view')
_rz(z,aZUB,'class',10,e,s,gg)
var t1UB=_oz(z,11,e,s,gg)
_(aZUB,t1UB)
_(oVUB,aZUB)
var e2UB=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(oVUB,e2UB)
_(hUUB,oVUB)
var b3UB=_n('view')
_rz(z,b3UB,'class',14,e,s,gg)
_(hUUB,b3UB)
_(xQUB,hUUB)
}
else{xQUB.wxVkey=2
var o4UB=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var x5UB=_n('view')
_rz(z,x5UB,'class',17,e,s,gg)
var o6UB=_oz(z,18,e,s,gg)
_(x5UB,o6UB)
_(o4UB,x5UB)
var f7UB=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(o4UB,f7UB)
_(xQUB,o4UB)
}
var oRUB=_v()
_(oPUB,oRUB)
if(_oz(z,21,e,s,gg)){oRUB.wxVkey=1
var c8UB=_mz(z,'view',['bindtap',22,'class',1],[],e,s,gg)
var h9UB=_n('view')
_rz(z,h9UB,'class',24,e,s,gg)
var o0UB=_n('view')
_rz(z,o0UB,'class',25,e,s,gg)
var cAVB=_oz(z,26,e,s,gg)
_(o0UB,cAVB)
_(h9UB,o0UB)
var oBVB=_mz(z,'image',['class',27,'src',1],[],e,s,gg)
_(h9UB,oBVB)
var lCVB=_n('view')
_rz(z,lCVB,'class',29,e,s,gg)
var aDVB=_oz(z,30,e,s,gg)
_(lCVB,aDVB)
_(h9UB,lCVB)
var tEVB=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(h9UB,tEVB)
_(c8UB,h9UB)
var eFVB=_n('view')
_rz(z,eFVB,'class',33,e,s,gg)
_(c8UB,eFVB)
_(oRUB,c8UB)
}
else{oRUB.wxVkey=2
var bGVB=_mz(z,'view',['bindtap',34,'class',1],[],e,s,gg)
var oHVB=_n('view')
_rz(z,oHVB,'class',36,e,s,gg)
var xIVB=_oz(z,37,e,s,gg)
_(oHVB,xIVB)
_(bGVB,oHVB)
var oJVB=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
_(bGVB,oJVB)
_(oRUB,bGVB)
}
var fSUB=_v()
_(oPUB,fSUB)
if(_oz(z,40,e,s,gg)){fSUB.wxVkey=1
var fKVB=_mz(z,'view',['bindtap',41,'class',1],[],e,s,gg)
var cLVB=_n('view')
_rz(z,cLVB,'class',43,e,s,gg)
var hMVB=_n('view')
_rz(z,hMVB,'class',44,e,s,gg)
var oNVB=_oz(z,45,e,s,gg)
_(hMVB,oNVB)
_(cLVB,hMVB)
_(fKVB,cLVB)
var cOVB=_n('view')
_rz(z,cOVB,'class',46,e,s,gg)
_(fKVB,cOVB)
_(fSUB,fKVB)
}
else{fSUB.wxVkey=2
var oPVB=_mz(z,'view',['bindtap',47,'class',1],[],e,s,gg)
var lQVB=_n('view')
_rz(z,lQVB,'class',49,e,s,gg)
var aRVB=_oz(z,50,e,s,gg)
_(lQVB,aRVB)
_(oPVB,lQVB)
_(fSUB,oPVB)
}
var cTUB=_v()
_(oPUB,cTUB)
if(_oz(z,51,e,s,gg)){cTUB.wxVkey=1
var tSVB=_mz(z,'view',['bindtap',52,'class',1],[],e,s,gg)
var eTVB=_n('view')
_rz(z,eTVB,'class',54,e,s,gg)
var oVVB=_n('view')
_rz(z,oVVB,'class',55,e,s,gg)
var xWVB=_oz(z,56,e,s,gg)
_(oVVB,xWVB)
_(eTVB,oVVB)
var bUVB=_v()
_(eTVB,bUVB)
if(_oz(z,57,e,s,gg)){bUVB.wxVkey=1
var oXVB=_mz(z,'image',['class',58,'src',1],[],e,s,gg)
_(bUVB,oXVB)
}
else{bUVB.wxVkey=2
var fYVB=_n('view')
_rz(z,fYVB,'class',60,e,s,gg)
var cZVB=_mz(z,'view',['class',61,'decode',1,'selectable',2,'space',3],[],e,s,gg)
var h1VB=_oz(z,65,e,s,gg)
_(cZVB,h1VB)
_(fYVB,cZVB)
_(bUVB,fYVB)
}
bUVB.wxXCkey=1
bUVB.wxXCkey=3
_(tSVB,eTVB)
var o2VB=_n('view')
_rz(z,o2VB,'class',66,e,s,gg)
_(tSVB,o2VB)
_(cTUB,tSVB)
}
else{cTUB.wxVkey=2
var c3VB=_mz(z,'view',['bindtap',67,'class',1],[],e,s,gg)
var l5VB=_n('view')
_rz(z,l5VB,'class',69,e,s,gg)
var a6VB=_oz(z,70,e,s,gg)
_(l5VB,a6VB)
_(c3VB,l5VB)
var o4VB=_v()
_(c3VB,o4VB)
if(_oz(z,71,e,s,gg)){o4VB.wxVkey=1
var t7VB=_mz(z,'image',['class',72,'src',1],[],e,s,gg)
_(o4VB,t7VB)
}
else{o4VB.wxVkey=2
var e8VB=_n('view')
_rz(z,e8VB,'class',74,e,s,gg)
var b9VB=_mz(z,'view',['class',75,'decode',1,'selectable',2,'space',3],[],e,s,gg)
var o0VB=_oz(z,79,e,s,gg)
_(b9VB,o0VB)
_(e8VB,b9VB)
_(o4VB,e8VB)
}
o4VB.wxXCkey=1
o4VB.wxXCkey=3
_(cTUB,c3VB)
}
xQUB.wxXCkey=1
xQUB.wxXCkey=3
xQUB.wxXCkey=3
oRUB.wxXCkey=1
oRUB.wxXCkey=3
oRUB.wxXCkey=3
fSUB.wxXCkey=1
cTUB.wxXCkey=1
cTUB.wxXCkey=3
cTUB.wxXCkey=3
_(bOUB,oPUB)
var xAWB=_n('view')
_rz(z,xAWB,'class',80,e,s,gg)
_(bOUB,xAWB)
_(r,bOUB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/list/components/screen-type/index.wxml'] = [$gwx97_XC_71, './train/pages/list/components/screen-type/index.wxml'];else __wxAppCode__['train/pages/list/components/screen-type/index.wxml'] = $gwx97_XC_71( './train/pages/list/components/screen-type/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/list/components/screen-type/index.wxss'] = setCssToHead([".",[1],"screen-type-wrapper{background:#fff;border-top:1px solid #e5e5e5;bottom:0;font-size:",[0,22],";left:0;position:fixed;width:100%}\n.",[1],"screen-type{display:flex;height:",[0,98],";width:100%}\n.",[1],"safe-area{height:calc(env(safe-area-inset-bottom) / 2);height:calc(constant(safe-area-inset-bottom) / 2)}\n.",[1],"screen-type .",[1],"screen-type-item-bg{align-items:center;display:flex;flex:1;flex-direction:column;justify-content:center}\n.",[1],"screen-type .",[1],"selection-tag{background-color:#ffd420;border-top-left-radius:",[0,100],";border-top-right-radius:",[0,100],";height:",[0,8],";margin-top:",[0,4],";width:",[0,70],"}\n.",[1],"screen-type .",[1],"screen-type-item-u{align-items:center;color:#000;display:flex;flex:1;flex-direction:row;justify-content:center;padding-bottom:",[0,12],";text-align:center}\n.",[1],"screen-type .",[1],"screen-type-item-u wx-image{height:",[0,20],";width:",[0,20],"}\n.",[1],"screen-type .",[1],"screen-type-item-u .",[1],"unselected{color:rgba(0,0,0,.42)}\n.",[1],"screen-type .",[1],"screen-type-item{align-items:center;color:#000;display:flex;flex-direction:row;justify-content:center;text-align:center}\n.",[1],"screen-type .",[1],"screen-type-item wx-image{height:",[0,20],";width:",[0,20],"}\n.",[1],"screen-type .",[1],"screen-type-item .",[1],"selected{color:rgba(0,0,0,.84)}\n.",[1],"screen-type .",[1],"screen-type-item .",[1],"unselected{color:rgba(0,0,0,.42)}\n.",[1],"screen-type .",[1],"screen-type-item .",[1],"count{align-items:center;background-color:#ffd420;border-radius:",[0,14],";color:#000;display:flex;font-size:",[0,18],";font-weight:700;height:",[0,26],";justify-content:center;margin-left:",[0,3],";width:",[0,26],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/list/components/screen-type/index.wxss:1:1013)",{path:"./train/pages/list/components/screen-type/index.wxss"});
}$gwx97_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_72 || [];
function gz$gwx97_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'switch-date'])
Z([3,'datePreviewHandler'])
Z([a,[3,'switch-date-preview '],[[2,'?:'],[[7],[3,'isDisablePre']],[1,'switch-date-disable'],[1,'']]])
Z([3,'date-arrow'])
Z([[2,'?:'],[[7],[3,'isDisablePre']],[1,'https://p0.meituan.net/travelcube/578325c0a5b7992e537e30f63f6c9782251.png@12w_18h_80q'],[1,'https://p0.meituan.net/travelcube/8faae8898627cb75cf7e7063ecb7fb24237.png@12w_18h_80q']])
Z([3,'preview-text'])
Z([3,'前一天'])
Z([3,'selectDateHanler'])
Z([3,'switch-date-content'])
Z([3,'calender-image'])
Z([3,'https://p1.meituan.net/travelcube/5ff62b41d88d70c125e13830bab5dfd3273.png@28w_28h_80q'])
Z([3,'calender-date'])
Z([a,[[7],[3,'day']]])
Z([a,[[7],[3,'customTip']]])
Z([3,'calender-arrow'])
Z([3,'dateNextHandler'])
Z([a,[3,'switch-date-next '],[[2,'?:'],[[7],[3,'isDisableNext']],[1,'switch-date-disable'],[1,'']]])
Z([3,'next-text'])
Z([3,'后一天'])
Z([3,'date-arrow date-arrow-next'])
Z([[2,'?:'],[[7],[3,'isDisableNext']],[1,'https://p0.meituan.net/travelcube/578325c0a5b7992e537e30f63f6c9782251.png@12w_18h_80q'],[1,'https://p0.meituan.net/travelcube/8faae8898627cb75cf7e7063ecb7fb24237.png@12w_18h_80q']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_72=true;
var x=['./train/pages/list/components/switch-date/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_72_1()
var fCWB=_n('view')
_rz(z,fCWB,'class',0,e,s,gg)
var cDWB=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var hEWB=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(cDWB,hEWB)
var oFWB=_n('text')
_rz(z,oFWB,'class',5,e,s,gg)
var cGWB=_oz(z,6,e,s,gg)
_(oFWB,cGWB)
_(cDWB,oFWB)
_(fCWB,cDWB)
var oHWB=_mz(z,'view',['catchtap',7,'class',1],[],e,s,gg)
var lIWB=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(oHWB,lIWB)
var aJWB=_n('text')
_rz(z,aJWB,'class',11,e,s,gg)
var tKWB=_oz(z,12,e,s,gg)
_(aJWB,tKWB)
_(oHWB,aJWB)
var eLWB=_n('text')
var bMWB=_oz(z,13,e,s,gg)
_(eLWB,bMWB)
_(oHWB,eLWB)
var oNWB=_n('view')
_rz(z,oNWB,'class',14,e,s,gg)
_(oHWB,oNWB)
_(fCWB,oHWB)
var xOWB=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var oPWB=_n('text')
_rz(z,oPWB,'class',17,e,s,gg)
var fQWB=_oz(z,18,e,s,gg)
_(oPWB,fQWB)
_(xOWB,oPWB)
var cRWB=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(xOWB,cRWB)
_(fCWB,xOWB)
_(r,fCWB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/list/components/switch-date/index.wxml'] = [$gwx97_XC_72, './train/pages/list/components/switch-date/index.wxml'];else __wxAppCode__['train/pages/list/components/switch-date/index.wxml'] = $gwx97_XC_72( './train/pages/list/components/switch-date/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/list/components/switch-date/index.wxss'] = setCssToHead([".",[1],"switch-date{background:#fff;box-sizing:border-box;color:#353535;display:flex;font-size:",[0,28],";height:",[0,88],";left:0;line-height:",[0,88],";padding:0 ",[0,24],";position:fixed;top:0;width:100%;z-index:30}\n.",[1],"switch-date .",[1],"switch-date-disable{color:#b2b2b2}\n.",[1],"switch-date .",[1],"switch-date-content{background:#f4f4f4;border-radius:",[0,6],";height:",[0,64],";line-height:",[0,64],";margin-top:",[0,12],";padding:0 ",[0,20],";text-align:center}\n.",[1],"switch-date .",[1],"switch-date-content .",[1],"calender-image{display:inline-block;height:",[0,28],";margin:",[0,18]," 0;vertical-align:top;width:",[0,28],"}\n.",[1],"switch-date .",[1],"switch-date-content .",[1],"calender-date{margin:0 ",[0,12]," 0 ",[0,22],"}\n.",[1],"switch-date .",[1],"switch-date-content .",[1],"calender-arrow{border-bottom:",[0,2]," solid #000;border-left:",[0,2]," solid #000;display:inline-block;height:",[0,12],";margin-left:",[0,29],";position:relative;top:",[0,-5],";transform:rotate(-45deg) skew(5deg,5deg);width:",[0,12],"}\n.",[1],"switch-date .",[1],"date-arrow{height:",[0,14.6],";position:relative;top:",[0,-1],";width:",[0,9.6],"}\n.",[1],"switch-date .",[1],"switch-date-next,.",[1],"switch-date .",[1],"switch-date-preview{flex:1}\n.",[1],"switch-date .",[1],"preview-text{margin-left:",[0,11.8],"}\n.",[1],"switch-date .",[1],"next-text{margin-right:",[0,11.8],"}\n.",[1],"switch-date .",[1],"switch-date-next{text-align:right}\n.",[1],"switch-date .",[1],"switch-date-next .",[1],"date-arrow-next{transform:rotate(180deg)}\n",],undefined,{path:"./train/pages/list/components/switch-date/index.wxss"});
}$gwx97_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_73 || [];
function gz$gwx97_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'dateNextHandler'])
Z([3,'datePreviewHandler'])
Z([3,'selectDateHanler'])
Z([[6],[[6],[[7],[3,'currentDate']],[3,'startDate']],[3,'customDay']])
Z([[6],[[6],[[7],[3,'currentDate']],[3,'startDate']],[3,'customTip']])
Z([[6],[[6],[[7],[3,'currentDate']],[3,'startDate']],[3,'day']])
Z([[6],[[7],[3,'currentDate']],[3,'isDisablePre']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isFirstShowEmpty']],[[2,'!'],[[7],[3,'isLoaded']]]],[[2,'==='],[[6],[[7],[3,'traincodes']],[3,'length']],[1,0]]])
Z([3,'backToIndexHandler'])
Z([[7],[3,'currentSearch']])
Z([[7],[3,'noDataTime']])
Z([[2,'>'],[[6],[[7],[3,'traincodes']],[3,'length']],[1,0]])
Z([3,'clickTrainCodeHandler'])
Z([[7],[3,'isLoaded']])
Z([[7],[3,'qiangpiaoStatus']])
Z([[7],[3,'screen']])
Z([[7],[3,'tipsInfo']])
Z([[7],[3,'traincodes']])
Z([[7],[3,'yupiaoThreshold']])
Z(z[12])
Z([3,'screenHandler'])
Z([3,'selectGCDHandler'])
Z([3,'selectStartHandler'])
Z([3,'selectTimeHandler'])
Z(z[16])
Z([3,'confirmFilterHandler'])
Z([3,'resetFilterHandler'])
Z(z[21])
Z([3,'selectFilterHandler'])
Z(z[16])
Z(z[14])
Z([3,'zan-dialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_73=true;
var x=['./train/pages/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_73_1()
var oTWB=_n('view')
_rz(z,oTWB,'class',0,e,s,gg)
var aXWB=_mz(z,'switch-date',['bind:dateNextHandler',1,'bind:datePreviewHandler',1,'bind:selectDateHanler',2,'customDay',3,'customTip',4,'day',5,'isDisablePre',6],[],e,s,gg)
_(oTWB,aXWB)
var cUWB=_v()
_(oTWB,cUWB)
if(_oz(z,8,e,s,gg)){cUWB.wxVkey=1
var tYWB=_mz(z,'no-data',['bind:backToIndexHandler',9,'currentSearch',1,'noDataTime',2],[],e,s,gg)
_(cUWB,tYWB)
}
var oVWB=_v()
_(oTWB,oVWB)
if(_oz(z,12,e,s,gg)){oVWB.wxVkey=1
var eZWB=_mz(z,'list',['bind:clickTrainCodeHandler',13,'isLoaded',1,'qiangpiaoStatus',2,'screen',3,'tipsInfo',4,'traincodes',5,'yupiaoThreshold',6],[],e,s,gg)
_(oVWB,eZWB)
}
var lWWB=_v()
_(oTWB,lWWB)
if(_oz(z,20,e,s,gg)){lWWB.wxVkey=1
var b1WB=_mz(z,'screen-type',['bind:screenHandler',21,'bind:selectGCDHandler',1,'bind:selectStartHandler',2,'bind:selectTimeHandler',3,'screen',4],[],e,s,gg)
_(lWWB,b1WB)
}
var o2WB=_mz(z,'screen-select',['bind:confirmFilterHandler',26,'bind:resetFilterHandler',1,'bind:screenHandler',2,'bind:selectFilterHandler',3,'screen',4],[],e,s,gg)
_(oTWB,o2WB)
var x3WB=_n('loading')
_rz(z,x3WB,'isLoaded',31,e,s,gg)
_(oTWB,x3WB)
var o4WB=_n('zan-dialog')
_rz(z,o4WB,'id',32,e,s,gg)
_(oTWB,o4WB)
cUWB.wxXCkey=1
cUWB.wxXCkey=3
oVWB.wxXCkey=1
oVWB.wxXCkey=3
lWWB.wxXCkey=1
lWWB.wxXCkey=3
_(r,oTWB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/list/index.wxml'] = [$gwx97_XC_73, './train/pages/list/index.wxml'];else __wxAppCode__['train/pages/list/index.wxml'] = $gwx97_XC_73( './train/pages/list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/list/index.wxss'] = setCssToHead([".",[1],"page{min-height:100%}\n",],undefined,{path:"./train/pages/list/index.wxss"});
}$gwx97_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_74 || [];
function gz$gwx97_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'login-12036-page'])
Z([3,'handleFormSubmit'])
Z([a,[3,'padding: 0 40rpx '],[[7],[3,'safeAreaHeight']],[3,'rpx']])
Z([3,'account-info-item'])
Z([3,'label iconfont icon-shouji'])
Z([3,'handleFieldInput'])
Z([3,'next'])
Z([3,'account'])
Z([3,'30'])
Z([3,'12306账号（用户名/邮箱/手机号）'])
Z([3,'color:#c0c0c0'])
Z([[7],[3,'account']])
Z(z[3])
Z([3,'label iconfont icon-mima'])
Z(z[5])
Z([3,'done'])
Z([3,'password'])
Z(z[8])
Z([[2,'!'],[[7],[3,'isShowPassword']]])
Z([3,'12306密码'])
Z(z[10])
Z([[7],[3,'password']])
Z([3,'toggleShowPassword'])
Z([a,[3,'iconfont icon-yanjing '],[[2,'?:'],[[7],[3,'isShowPassword']],[1,'active'],[1,'']]])
Z([3,'account-agreement'])
Z([3,'toggleAgree'])
Z([a,[3,'iconfont '],[[2,'?:'],[[7],[3,'isAgree']],[1,'icon-liebiaoyegouxuanx'],[1,'icon-weigouxuanx']]])
Z([3,'同意 '])
Z([3,'goToPage12306ListText'])
Z([3,'account-agreement-link'])
Z([3,'《账户授权协议》'])
Z([3,'submit-btn'])
Z([3,'submit'])
Z([3,'primary'])
Z([3,'登录12306购票'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_74=true;
var x=['./train/pages/login-12306/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_74_1()
var c6WB=_n('view')
_rz(z,c6WB,'class',0,e,s,gg)
var h7WB=_mz(z,'form',['bindsubmit',1,'style',1],[],e,s,gg)
var o8WB=_n('view')
_rz(z,o8WB,'class',3,e,s,gg)
var c9WB=_n('view')
_rz(z,c9WB,'class',4,e,s,gg)
_(o8WB,c9WB)
var o0WB=_mz(z,'input',['bindinput',5,'confirmType',1,'data-field',2,'maxlength',3,'placeholder',4,'placeholderStyle',5,'value',6],[],e,s,gg)
_(o8WB,o0WB)
_(h7WB,o8WB)
var lAXB=_n('view')
_rz(z,lAXB,'class',12,e,s,gg)
var aBXB=_n('view')
_rz(z,aBXB,'class',13,e,s,gg)
_(lAXB,aBXB)
var tCXB=_mz(z,'input',['bindinput',14,'confirmType',1,'data-field',2,'maxlength',3,'password',4,'placeholder',5,'placeholderStyle',6,'value',7],[],e,s,gg)
_(lAXB,tCXB)
var eDXB=_mz(z,'view',['bind:tap',22,'class',1],[],e,s,gg)
_(lAXB,eDXB)
_(h7WB,lAXB)
var bEXB=_n('view')
_rz(z,bEXB,'class',24,e,s,gg)
var oFXB=_n('view')
_rz(z,oFXB,'bind:tap',25,e,s,gg)
var xGXB=_n('text')
_rz(z,xGXB,'class',26,e,s,gg)
_(oFXB,xGXB)
var oHXB=_oz(z,27,e,s,gg)
_(oFXB,oHXB)
_(bEXB,oFXB)
var fIXB=_mz(z,'view',['bind:tap',28,'class',1],[],e,s,gg)
var cJXB=_oz(z,30,e,s,gg)
_(fIXB,cJXB)
_(bEXB,fIXB)
_(h7WB,bEXB)
var hKXB=_mz(z,'button',['class',31,'formType',1,'type',2],[],e,s,gg)
var oLXB=_oz(z,34,e,s,gg)
_(hKXB,oLXB)
_(h7WB,hKXB)
_(c6WB,h7WB)
_(r,c6WB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/login-12306/index.wxml'] = [$gwx97_XC_74, './train/pages/login-12306/index.wxml'];else __wxAppCode__['train/pages/login-12306/index.wxml'] = $gwx97_XC_74( './train/pages/login-12306/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/login-12306/index.wxss'] = setCssToHead([[2,"./train/scss/fonts/iconfont.wxss"],".",[1],"login-12036-page{--active-color:#ff9a14;background-color:#fff;box-sizing:border-box;display:flex;flex-direction:column;height:100%;position:relative;width:100%}\n.",[1],"login-12036-page \x3e wx-form{flex:1;line-height:1.4;padding:0 ",[0,40]," calc(",[0,40]," + constant(safe-area-inset-bottom))}\n.",[1],"account-info-item{align-items:center;color:#666;display:flex;font-size:",[0,30],";padding:",[0,38]," 0;position:relative}\n.",[1],"account-info-item::after{border-bottom:",[0,2]," solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n.",[1],"account-info-item \x3e .",[1],"label{width:",[0,54],"}\n.",[1],"account-info-item .",[1],"iconfont{color:silver;font-size:",[0,32],";margin-left:",[0,10],"}\n.",[1],"account-info-item wx-input{color:#333;flex:1;font-size:",[0,30],";height:",[0,42],";line-height:",[0,42],";min-height:",[0,20],"}\n.",[1],"icon-yanjing{font-size:",[0,20],"!important;padding:0 ",[0,8],"}\n.",[1],"icon-yanjing.",[1],"active{color:var(--active-color)}\n.",[1],"account-agreement{align-items:center;color:silver;display:flex;font-size:",[0,30],";padding:",[0,34]," 0}\n.",[1],"account-agreement-link{color:#666}\n.",[1],"account-agreement .",[1],"iconfont{margin-right:",[0,12],"}\n.",[1],"account-agreement .",[1],"icon-weigouxuanx{color:#d3d5d6}\n.",[1],"account-agreement .",[1],"icon-liebiaoyegouxuanx{color:var(--active-color)}\n.",[1],"submit-btn{background-image:linear-gradient(90deg,#ffa333,#ff8f36);border:0;border-radius:",[0,8],";color:#fff;font-size:",[0,34],";height:",[0,90],";letter-spacing:0;line-height:",[0,90],";width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/login-12306/index.wxss:1:737)",{path:"./train/pages/login-12306/index.wxss"});
}$gwx97_XC_75=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_75 || [];
function gz$gwx97_XC_75_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_75_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_75_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_75_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'orders'])
Z([3,'order'])
Z([[7],[3,'orders']])
Z([3,'unique'])
Z([3,'orderClickHandler'])
Z([a,[3,'order '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'order']],[3,'orderStatusCode']],[[6],[[7],[3,'ordersState']],[3,'HAS_CANCELED']]],[[2,'==='],[[6],[[7],[3,'order']],[3,'orderStatusCode']],[[6],[[7],[3,'ordersState']],[3,'PAY_TIMEOUT']]]],[[2,'==='],[[6],[[7],[3,'order']],[3,'orderStatusCode']],[[6],[[7],[3,'ordersState']],[3,'TO_BE_PAY_HOLDSEAT_CANCEL']]]],[[2,'==='],[[6],[[7],[3,'order']],[3,'orderStatusCode']],[[6],[[7],[3,'ordersState']],[3,'TO_BE_PAY_HOLDSEAT_TIMEOUT']]]],[1,'order-cancel'],[1,'']]])
Z([[7],[3,'order']])
Z([3,'order-info'])
Z([3,'order-stations'])
Z([a,[[6],[[7],[3,'order']],[3,'fromStationName']]])
Z([3,'city-arrow'])
Z([3,'city-arrow-icon'])
Z([a,[[6],[[7],[3,'order']],[3,'toStationName']]])
Z([[6],[[7],[3,'order']],[3,'grabTicket']])
Z([3,'grab-flag'])
Z([3,'抢'])
Z([3,'order-info-item'])
Z([a,[3,'车次：'],[[6],[[7],[3,'order']],[3,'trainNo']]])
Z(z[16])
Z([a,[3,'出发：'],[[6],[[7],[3,'order']],[3,'departDateTime']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'order']],[3,'grabTicket']]],[[6],[[7],[3,'order']],[3,'price']]])
Z(z[16])
Z([a,[3,'总价：¥'],[[6],[[7],[3,'order']],[3,'price']]])
Z([3,'order-status'])
Z([a,[3,'order-status-name '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'order']],[3,'orderStatusCode']],[[6],[[7],[3,'ordersState']],[3,'TO_PAY']]],[1,'order-status-pay'],[1,'']]])
Z([a,[[6],[[7],[3,'order']],[3,'orderStatusTip']]])
Z([[6],[[7],[3,'order']],[3,'orderCanHide']])
Z([3,'hideOrderHandler'])
Z([3,'order-status-btn'])
Z([3,'delete'])
Z([[7],[3,'index']])
Z(z[6])
Z([3,'删除'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_75_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_75_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_75=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_75=true;
var x=['./train/pages/order-list/components/order-list/order-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_75_1()
var oNXB=_n('view')
_rz(z,oNXB,'class',0,e,s,gg)
var lOXB=_v()
_(oNXB,lOXB)
var aPXB=function(eRXB,tQXB,bSXB,gg){
var xUXB=_mz(z,'view',['bindtap',4,'class',1,'data-order',2],[],eRXB,tQXB,gg)
var oVXB=_n('view')
_rz(z,oVXB,'class',7,eRXB,tQXB,gg)
var cXXB=_n('view')
_rz(z,cXXB,'class',8,eRXB,tQXB,gg)
var oZXB=_n('view')
var c1XB=_oz(z,9,eRXB,tQXB,gg)
_(oZXB,c1XB)
_(cXXB,oZXB)
var o2XB=_n('view')
_rz(z,o2XB,'class',10,eRXB,tQXB,gg)
var l3XB=_n('icon')
_rz(z,l3XB,'class',11,eRXB,tQXB,gg)
_(o2XB,l3XB)
_(cXXB,o2XB)
var a4XB=_n('view')
var t5XB=_oz(z,12,eRXB,tQXB,gg)
_(a4XB,t5XB)
_(cXXB,a4XB)
var hYXB=_v()
_(cXXB,hYXB)
if(_oz(z,13,eRXB,tQXB,gg)){hYXB.wxVkey=1
var e6XB=_n('view')
_rz(z,e6XB,'class',14,eRXB,tQXB,gg)
var b7XB=_oz(z,15,eRXB,tQXB,gg)
_(e6XB,b7XB)
_(hYXB,e6XB)
}
hYXB.wxXCkey=1
_(oVXB,cXXB)
var o8XB=_n('view')
_rz(z,o8XB,'class',16,eRXB,tQXB,gg)
var x9XB=_oz(z,17,eRXB,tQXB,gg)
_(o8XB,x9XB)
_(oVXB,o8XB)
var o0XB=_n('view')
_rz(z,o0XB,'class',18,eRXB,tQXB,gg)
var fAYB=_oz(z,19,eRXB,tQXB,gg)
_(o0XB,fAYB)
_(oVXB,o0XB)
var fWXB=_v()
_(oVXB,fWXB)
if(_oz(z,20,eRXB,tQXB,gg)){fWXB.wxVkey=1
var cBYB=_n('view')
_rz(z,cBYB,'class',21,eRXB,tQXB,gg)
var hCYB=_oz(z,22,eRXB,tQXB,gg)
_(cBYB,hCYB)
_(fWXB,cBYB)
}
fWXB.wxXCkey=1
_(xUXB,oVXB)
var oDYB=_n('view')
_rz(z,oDYB,'class',23,eRXB,tQXB,gg)
var oFYB=_n('view')
_rz(z,oFYB,'class',24,eRXB,tQXB,gg)
var lGYB=_oz(z,25,eRXB,tQXB,gg)
_(oFYB,lGYB)
_(oDYB,oFYB)
var cEYB=_v()
_(oDYB,cEYB)
if(_oz(z,26,eRXB,tQXB,gg)){cEYB.wxVkey=1
var aHYB=_mz(z,'view',['catchtap',27,'class',1,'data-id',2,'data-index',3,'data-order',4],[],eRXB,tQXB,gg)
var tIYB=_oz(z,32,eRXB,tQXB,gg)
_(aHYB,tIYB)
_(cEYB,aHYB)
}
cEYB.wxXCkey=1
_(xUXB,oDYB)
_(bSXB,xUXB)
return bSXB
}
lOXB.wxXCkey=2
_2z(z,2,aPXB,e,s,gg,lOXB,'order','index','unique')
_(r,oNXB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_75";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_75();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-list/components/order-list/order-list.wxml'] = [$gwx97_XC_75, './train/pages/order-list/components/order-list/order-list.wxml'];else __wxAppCode__['train/pages/order-list/components/order-list/order-list.wxml'] = $gwx97_XC_75( './train/pages/order-list/components/order-list/order-list.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/order-list/components/order-list/order-list.wxss'] = setCssToHead([".",[1],"orders{background-color:#f4f4f4;padding:",[0,8]," 0}\n.",[1],"orders .",[1],"order{background:#fff;border-radius:",[0,6],";display:flex;line-height:1;margin:",[0,20]," ",[0,16],";padding:",[0,24]," ",[0,32],"}\n.",[1],"orders .",[1],"order .",[1],"order-info{color:#888;flex:1;font-size:",[0,24],";letter-spacing:",[0,.04],"}\n.",[1],"orders .",[1],"order .",[1],"order-info .",[1],"order-stations{color:#000;display:flex;font-size:",[0,32],";margin-bottom:",[0,16],"}\n.",[1],"orders .",[1],"order .",[1],"order-info .",[1],"order-info-item{line-height:",[0,32],";margin:",[0,10]," 0}\n.",[1],"orders .",[1],"order .",[1],"order-info .",[1],"city-arrow{display:inline-block;height:11px;margin:0 5px;position:relative;width:15px}\n.",[1],"orders .",[1],"order .",[1],"order-info .",[1],"city-arrow .",[1],"city-arrow-icon{border-bottom:1px solid #dadada;border-right:1px solid #dadada;display:block;height:2px;left:50%;position:absolute;top:50%;transform:skewX(40deg) translate(-50%,-50%);transform-origin:50% 50%;width:15px}\n.",[1],"orders .",[1],"order .",[1],"order-info .",[1],"grab-flag{background:#f5483b;border-radius:",[0,4],";color:#fff;font-size:",[0,22],";line-height:",[0,32],";margin-left:",[0,21],";padding:0 ",[0,5],"}\n.",[1],"orders .",[1],"order .",[1],"order-status .",[1],"order-status-name{color:#888;font-size:",[0,26],";line-height:",[0,40],";text-align:right}\n.",[1],"orders .",[1],"order .",[1],"order-status .",[1],"order-status-btn{border:1px solid #ccc;border-radius:",[0,8],";box-sizing:border-box;color:#4d4d4d;font-size:",[0,28],";line-height:",[0,40],";margin-top:",[0,40],";padding:",[0,8]," ",[0,32],";text-align:center}\n.",[1],"orders .",[1],"order .",[1],"order-status .",[1],"order-status-pay{color:#ff9835}\n.",[1],"orders .",[1],"order-cancel .",[1],"order-info,.",[1],"orders .",[1],"order-cancel .",[1],"order-info .",[1],"order-stations{color:rgba(82,42,42,.4)}\n.",[1],"orders .",[1],"order-cancel .",[1],"order-info .",[1],"grab-flag{background:#c5c5c5}\n",],undefined,{path:"./train/pages/order-list/components/order-list/order-list.wxss"});
}$gwx97_XC_76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_76 || [];
function gz$gwx97_XC_76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_76_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_76_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'hideOrderHandler'])
Z([3,'orderClickHandler'])
Z([[7],[3,'orders']])
Z([[7],[3,'ORDERS_STATE']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoaded']]],[[2,'||'],[[2,'!'],[[7],[3,'orders']]],[[2,'==='],[[6],[[7],[3,'orders']],[3,'length']],[1,0]]]])
Z([3,'no-data'])
Z([3,' 暂无订单，快去下单吧！ '])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_76_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_76_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_76=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_76=true;
var x=['./train/pages/order-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_76_1()
var bKYB=_n('view')
_rz(z,bKYB,'class',0,e,s,gg)
var xMYB=_mz(z,'order-list',['bindhideOrder',1,'bindorderClick',1,'orders',2,'ordersState',3],[],e,s,gg)
_(bKYB,xMYB)
var oLYB=_v()
_(bKYB,oLYB)
if(_oz(z,5,e,s,gg)){oLYB.wxVkey=1
var oNYB=_n('view')
_rz(z,oNYB,'class',6,e,s,gg)
var fOYB=_oz(z,7,e,s,gg)
_(oNYB,fOYB)
_(oLYB,oNYB)
}
oLYB.wxXCkey=1
_(r,bKYB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-list/index.wxml'] = [$gwx97_XC_76, './train/pages/order-list/index.wxml'];else __wxAppCode__['train/pages/order-list/index.wxml'] = $gwx97_XC_76( './train/pages/order-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/order-list/index.wxss'] = setCssToHead([".",[1],"page .",[1],"no-data{color:#888;font-size:",[0,26],";padding-top:",[0,400],";text-align:center}\n",],undefined,{path:"./train/pages/order-list/index.wxss"});
}$gwx97_XC_77=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_77 || [];
function gz$gwx97_XC_77_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_77_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_77_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_77_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[6],[[7],[3,'detail']],[3,'order_status_code']],[1,'100']])
Z([3,'detailTipsHandler'])
Z([3,'detail-tips-title'])
Z([3,' 订单明细 '])
Z(z[1])
Z([a,[3,'detail-tips-content '],[[2,'?:'],[[6],[[7],[3,'orderDetailTips']],[3,'isShow']],[1,''],[1,'order-detail-animation']],[3,' '],[[2,'?:'],[[2,'&&'],[[7],[3,'detail']],[[6],[[7],[3,'detail']],[3,'qorder_id']]],[1,'for-grab-detail'],[1,'']]])
Z([[2,'&&'],[[7],[3,'detail']],[[6],[[7],[3,'detail']],[3,'qorder_id']]])
Z([3,'grab-detail'])
Z([3,'title'])
Z([3,'订单信息'])
Z([3,'grab-detail-list'])
Z([3,'grab-detail-item'])
Z([3,'label'])
Z([3,'订单号'])
Z([3,'text'])
Z([a,[[6],[[7],[3,'detail']],[3,'order_id']]])
Z(z[11])
Z(z[12])
Z([3,'下单时间'])
Z(z[14])
Z([a,[[6],[[7],[3,'detail']],[3,'pay_time']]])
Z(z[11])
Z(z[12])
Z([3,'总票价'])
Z(z[14])
Z([a,[[6],[[7],[3,'detail']],[3,'tickets_total_price']]])
Z(z[11])
Z(z[12])
Z([3,'抢票加速包'])
Z(z[14])
Z([a,[3,'¥'],[[6],[[6],[[7],[3,'detail']],[3,'speed_up_package']],[3,'package_total_cost']]])
Z([3,'footer'])
Z(z[12])
Z([3,'总价'])
Z(z[14])
Z([a,z[30][1],[[6],[[7],[3,'detail']],[3,'order_total_price']]])
Z(z[7])
Z(z[8])
Z([3,'抢票信息'])
Z(z[10])
Z(z[11])
Z(z[12])
Z([3,'抢票号'])
Z(z[14])
Z([a,[[6],[[7],[3,'detail']],[3,'qorder_id']]])
Z(z[11])
Z(z[12])
Z([3,'选择车次'])
Z(z[14])
Z([a,[3,' '],[[6],[[6],[[7],[3,'detail']],[3,'grabticket_info']],[3,'train_code']],[3,' ']])
Z(z[11])
Z(z[12])
Z([3,'选择坐席'])
Z(z[14])
Z([a,[[6],[[6],[[7],[3,'detail']],[3,'grabticket_info']],[3,'seat_type']]])
Z([3,'tips-content-title'])
Z([3,'订单明细'])
Z([3,'tips-content-info'])
Z([3,'order-code'])
Z([[6],[[7],[3,'detail']],[3,'order_id_12306']])
Z([3,'order-code-title'])
Z([a,[3,' 取票号 '],[[6],[[7],[3,'detail']],[3,'order_id_12306']],z[49][1]])
Z(z[60])
Z([a,[3,'订单号 '],z[15][1]])
Z([3,'order-info-item'])
Z([3,'adult'])
Z([[6],[[7],[3,'orderDetailTips']],[3,'adults']])
Z([3,'unique'])
Z([3,'order-info-flex'])
Z([3,'flex-left'])
Z([3,'seat-title'])
Z([a,[[6],[[7],[3,'adult']],[3,'typeName']]])
Z([3,' (成人票) '])
Z([3,'flex-right'])
Z([a,[3,'￥'],[[6],[[7],[3,'adult']],[3,'price']],[3,'×'],[[6],[[7],[3,'adult']],[3,'num']],[3,'张']])
Z([3,'student'])
Z([[6],[[7],[3,'orderDetailTips']],[3,'students']])
Z(z[67])
Z(z[68])
Z(z[69])
Z(z[70])
Z([a,[[6],[[7],[3,'student']],[3,'typeName']]])
Z([3,' (学生票) '])
Z(z[73])
Z([a,z[74][1],[[6],[[7],[3,'student']],[3,'price']],z[74][3],[[6],[[7],[3,'student']],[3,'num']],z[74][5]])
Z([3,'child'])
Z([[6],[[7],[3,'orderDetailTips']],[3,'childs']])
Z(z[67])
Z(z[68])
Z(z[69])
Z(z[70])
Z([a,[[6],[[7],[3,'child']],[3,'typeName']]])
Z([3,' (儿童票) '])
Z(z[73])
Z([a,z[74][1],[[6],[[7],[3,'child']],[3,'price']],z[74][3],[[6],[[7],[3,'child']],[3,'num']],z[74][5]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'detail']],[3,'purchasing_cost_total']],[[6],[[7],[3,'detail']],[3,'tickets']]],[[6],[[6],[[7],[3,'detail']],[3,'tickets']],[3,'length']]])
Z(z[68])
Z(z[69])
Z(z[70])
Z([3,'代购费'])
Z(z[73])
Z([a,z[74][1],[[2,'/'],[[6],[[7],[3,'detail']],[3,'purchasing_cost_total']],[[6],[[6],[[7],[3,'detail']],[3,'tickets']],[3,'length']]],z[74][3],[[6],[[6],[[7],[3,'detail']],[3,'tickets']],[3,'length']],z[74][5]])
Z([3,'cost'])
Z([[6],[[7],[3,'detail']],[3,'paperElectricCostList']])
Z(z[67])
Z(z[68])
Z(z[69])
Z(z[70])
Z([a,[[6],[[7],[3,'cost']],[3,'seatTypeName']],[3,'服务费']])
Z(z[73])
Z([a,z[74][1],[[6],[[7],[3,'cost']],[3,'purchase']],z[74][3],[[6],[[7],[3,'cost']],[3,'count']],[3,'份']])
Z([[2,'>'],[[6],[[7],[3,'detail']],[3,'is_promotion']],[1,0]])
Z(z[68])
Z(z[69])
Z(z[70])
Z([3,'优惠'])
Z(z[73])
Z([a,[3,'- ￥'],[[6],[[7],[3,'detail']],[3,'promotion_money']]])
Z([3,'order-info-item order-info-flex order-total-price'])
Z([3,'flex-left total-price-title'])
Z(z[33])
Z([3,'flex-right total-price-num'])
Z([a,z[74][1],[[6],[[7],[3,'detail']],[3,'f_payMoney']]])
Z([3,'order-detail-close'])
Z([3,'https://p0.meituan.net/travelcube/aa75ebb48c34e33f94a3e006a892b815507.png@46w_46h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_77_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_77_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_77=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_77=true;
var x=['./train/pages/order-view/components/order-detail-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_77_1()
var hQYB=_v()
_(r,hQYB)
if(_oz(z,0,e,s,gg)){hQYB.wxVkey=1
var oRYB=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var cSYB=_oz(z,3,e,s,gg)
_(oRYB,cSYB)
_(hQYB,oRYB)
}
var oTYB=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var lUYB=_v()
_(oTYB,lUYB)
if(_oz(z,6,e,s,gg)){lUYB.wxVkey=1
var aVYB=_n('view')
_rz(z,aVYB,'class',7,e,s,gg)
var tWYB=_n('view')
_rz(z,tWYB,'class',8,e,s,gg)
var eXYB=_oz(z,9,e,s,gg)
_(tWYB,eXYB)
_(aVYB,tWYB)
var bYYB=_n('view')
_rz(z,bYYB,'class',10,e,s,gg)
var oZYB=_n('view')
_rz(z,oZYB,'class',11,e,s,gg)
var x1YB=_n('view')
_rz(z,x1YB,'class',12,e,s,gg)
var o2YB=_oz(z,13,e,s,gg)
_(x1YB,o2YB)
_(oZYB,x1YB)
var f3YB=_n('view')
_rz(z,f3YB,'class',14,e,s,gg)
var c4YB=_oz(z,15,e,s,gg)
_(f3YB,c4YB)
_(oZYB,f3YB)
_(bYYB,oZYB)
var h5YB=_n('view')
_rz(z,h5YB,'class',16,e,s,gg)
var o6YB=_n('view')
_rz(z,o6YB,'class',17,e,s,gg)
var c7YB=_oz(z,18,e,s,gg)
_(o6YB,c7YB)
_(h5YB,o6YB)
var o8YB=_n('view')
_rz(z,o8YB,'class',19,e,s,gg)
var l9YB=_oz(z,20,e,s,gg)
_(o8YB,l9YB)
_(h5YB,o8YB)
_(bYYB,h5YB)
var a0YB=_n('view')
_rz(z,a0YB,'class',21,e,s,gg)
var tAZB=_n('view')
_rz(z,tAZB,'class',22,e,s,gg)
var eBZB=_oz(z,23,e,s,gg)
_(tAZB,eBZB)
_(a0YB,tAZB)
var bCZB=_n('view')
_rz(z,bCZB,'class',24,e,s,gg)
var oDZB=_oz(z,25,e,s,gg)
_(bCZB,oDZB)
_(a0YB,bCZB)
_(bYYB,a0YB)
var xEZB=_n('view')
_rz(z,xEZB,'class',26,e,s,gg)
var oFZB=_n('view')
_rz(z,oFZB,'class',27,e,s,gg)
var fGZB=_oz(z,28,e,s,gg)
_(oFZB,fGZB)
_(xEZB,oFZB)
var cHZB=_n('view')
_rz(z,cHZB,'class',29,e,s,gg)
var hIZB=_oz(z,30,e,s,gg)
_(cHZB,hIZB)
_(xEZB,cHZB)
_(bYYB,xEZB)
_(aVYB,bYYB)
var oJZB=_n('view')
_rz(z,oJZB,'class',31,e,s,gg)
var cKZB=_n('label')
_rz(z,cKZB,'class',32,e,s,gg)
var oLZB=_oz(z,33,e,s,gg)
_(cKZB,oLZB)
_(oJZB,cKZB)
var lMZB=_n('label')
_rz(z,lMZB,'class',34,e,s,gg)
var aNZB=_oz(z,35,e,s,gg)
_(lMZB,aNZB)
_(oJZB,lMZB)
_(aVYB,oJZB)
_(lUYB,aVYB)
var tOZB=_n('view')
_rz(z,tOZB,'class',36,e,s,gg)
var ePZB=_n('view')
_rz(z,ePZB,'class',37,e,s,gg)
var bQZB=_oz(z,38,e,s,gg)
_(ePZB,bQZB)
_(tOZB,ePZB)
var oRZB=_n('view')
_rz(z,oRZB,'class',39,e,s,gg)
var xSZB=_n('view')
_rz(z,xSZB,'class',40,e,s,gg)
var oTZB=_n('view')
_rz(z,oTZB,'class',41,e,s,gg)
var fUZB=_oz(z,42,e,s,gg)
_(oTZB,fUZB)
_(xSZB,oTZB)
var cVZB=_n('view')
_rz(z,cVZB,'class',43,e,s,gg)
var hWZB=_oz(z,44,e,s,gg)
_(cVZB,hWZB)
_(xSZB,cVZB)
_(oRZB,xSZB)
var oXZB=_n('view')
_rz(z,oXZB,'class',45,e,s,gg)
var cYZB=_n('view')
_rz(z,cYZB,'class',46,e,s,gg)
var oZZB=_oz(z,47,e,s,gg)
_(cYZB,oZZB)
_(oXZB,cYZB)
var l1ZB=_n('view')
_rz(z,l1ZB,'class',48,e,s,gg)
var a2ZB=_oz(z,49,e,s,gg)
_(l1ZB,a2ZB)
_(oXZB,l1ZB)
_(oRZB,oXZB)
var t3ZB=_n('view')
_rz(z,t3ZB,'class',50,e,s,gg)
var e4ZB=_n('view')
_rz(z,e4ZB,'class',51,e,s,gg)
var b5ZB=_oz(z,52,e,s,gg)
_(e4ZB,b5ZB)
_(t3ZB,e4ZB)
var o6ZB=_n('view')
_rz(z,o6ZB,'class',53,e,s,gg)
var x7ZB=_oz(z,54,e,s,gg)
_(o6ZB,x7ZB)
_(t3ZB,o6ZB)
_(oRZB,t3ZB)
_(tOZB,oRZB)
_(lUYB,tOZB)
}
else{lUYB.wxVkey=2
var o8ZB=_n('view')
_rz(z,o8ZB,'class',55,e,s,gg)
var f9ZB=_oz(z,56,e,s,gg)
_(o8ZB,f9ZB)
_(lUYB,o8ZB)
var c0ZB=_n('view')
_rz(z,c0ZB,'class',57,e,s,gg)
var hA1B=_n('view')
_rz(z,hA1B,'class',58,e,s,gg)
var oB1B=_v()
_(hA1B,oB1B)
if(_oz(z,59,e,s,gg)){oB1B.wxVkey=1
var cC1B=_n('text')
_rz(z,cC1B,'class',60,e,s,gg)
var oD1B=_oz(z,61,e,s,gg)
_(cC1B,oD1B)
_(oB1B,cC1B)
}
else{oB1B.wxVkey=2
var lE1B=_n('text')
_rz(z,lE1B,'class',62,e,s,gg)
var aF1B=_oz(z,63,e,s,gg)
_(lE1B,aF1B)
_(oB1B,lE1B)
}
oB1B.wxXCkey=1
_(c0ZB,hA1B)
var tG1B=_n('view')
_rz(z,tG1B,'class',64,e,s,gg)
var oJ1B=_v()
_(tG1B,oJ1B)
var xK1B=function(fM1B,oL1B,cN1B,gg){
var oP1B=_n('view')
_rz(z,oP1B,'class',68,fM1B,oL1B,gg)
var cQ1B=_n('view')
_rz(z,cQ1B,'class',69,fM1B,oL1B,gg)
var oR1B=_n('text')
_rz(z,oR1B,'class',70,fM1B,oL1B,gg)
var lS1B=_oz(z,71,fM1B,oL1B,gg)
_(oR1B,lS1B)
_(cQ1B,oR1B)
var aT1B=_oz(z,72,fM1B,oL1B,gg)
_(cQ1B,aT1B)
_(oP1B,cQ1B)
var tU1B=_n('view')
_rz(z,tU1B,'class',73,fM1B,oL1B,gg)
var eV1B=_oz(z,74,fM1B,oL1B,gg)
_(tU1B,eV1B)
_(oP1B,tU1B)
_(cN1B,oP1B)
return cN1B
}
oJ1B.wxXCkey=2
_2z(z,66,xK1B,e,s,gg,oJ1B,'adult','index','unique')
var bW1B=_v()
_(tG1B,bW1B)
var oX1B=function(oZ1B,xY1B,f11B,gg){
var h31B=_n('view')
_rz(z,h31B,'class',78,oZ1B,xY1B,gg)
var o41B=_n('view')
_rz(z,o41B,'class',79,oZ1B,xY1B,gg)
var c51B=_n('text')
_rz(z,c51B,'class',80,oZ1B,xY1B,gg)
var o61B=_oz(z,81,oZ1B,xY1B,gg)
_(c51B,o61B)
_(o41B,c51B)
var l71B=_oz(z,82,oZ1B,xY1B,gg)
_(o41B,l71B)
_(h31B,o41B)
var a81B=_n('view')
_rz(z,a81B,'class',83,oZ1B,xY1B,gg)
var t91B=_oz(z,84,oZ1B,xY1B,gg)
_(a81B,t91B)
_(h31B,a81B)
_(f11B,h31B)
return f11B
}
bW1B.wxXCkey=2
_2z(z,76,oX1B,e,s,gg,bW1B,'student','index','unique')
var e01B=_v()
_(tG1B,e01B)
var bA2B=function(xC2B,oB2B,oD2B,gg){
var cF2B=_n('view')
_rz(z,cF2B,'class',88,xC2B,oB2B,gg)
var hG2B=_n('view')
_rz(z,hG2B,'class',89,xC2B,oB2B,gg)
var oH2B=_n('text')
_rz(z,oH2B,'class',90,xC2B,oB2B,gg)
var cI2B=_oz(z,91,xC2B,oB2B,gg)
_(oH2B,cI2B)
_(hG2B,oH2B)
var oJ2B=_oz(z,92,xC2B,oB2B,gg)
_(hG2B,oJ2B)
_(cF2B,hG2B)
var lK2B=_n('view')
_rz(z,lK2B,'class',93,xC2B,oB2B,gg)
var aL2B=_oz(z,94,xC2B,oB2B,gg)
_(lK2B,aL2B)
_(cF2B,lK2B)
_(oD2B,cF2B)
return oD2B
}
e01B.wxXCkey=2
_2z(z,86,bA2B,e,s,gg,e01B,'child','index','unique')
var eH1B=_v()
_(tG1B,eH1B)
if(_oz(z,95,e,s,gg)){eH1B.wxVkey=1
var tM2B=_n('view')
_rz(z,tM2B,'class',96,e,s,gg)
var eN2B=_n('view')
_rz(z,eN2B,'class',97,e,s,gg)
var bO2B=_n('text')
_rz(z,bO2B,'class',98,e,s,gg)
var oP2B=_oz(z,99,e,s,gg)
_(bO2B,oP2B)
_(eN2B,bO2B)
_(tM2B,eN2B)
var xQ2B=_n('view')
_rz(z,xQ2B,'class',100,e,s,gg)
var oR2B=_oz(z,101,e,s,gg)
_(xQ2B,oR2B)
_(tM2B,xQ2B)
_(eH1B,tM2B)
}
var fS2B=_v()
_(tG1B,fS2B)
var cT2B=function(oV2B,hU2B,cW2B,gg){
var lY2B=_n('view')
_rz(z,lY2B,'class',105,oV2B,hU2B,gg)
var aZ2B=_n('view')
_rz(z,aZ2B,'class',106,oV2B,hU2B,gg)
var t12B=_n('text')
_rz(z,t12B,'class',107,oV2B,hU2B,gg)
var e22B=_oz(z,108,oV2B,hU2B,gg)
_(t12B,e22B)
_(aZ2B,t12B)
_(lY2B,aZ2B)
var b32B=_n('view')
_rz(z,b32B,'class',109,oV2B,hU2B,gg)
var o42B=_oz(z,110,oV2B,hU2B,gg)
_(b32B,o42B)
_(lY2B,b32B)
_(cW2B,lY2B)
return cW2B
}
fS2B.wxXCkey=2
_2z(z,103,cT2B,e,s,gg,fS2B,'cost','index','unique')
var bI1B=_v()
_(tG1B,bI1B)
if(_oz(z,111,e,s,gg)){bI1B.wxVkey=1
var x52B=_n('view')
_rz(z,x52B,'class',112,e,s,gg)
var o62B=_n('view')
_rz(z,o62B,'class',113,e,s,gg)
var f72B=_n('text')
_rz(z,f72B,'class',114,e,s,gg)
var c82B=_oz(z,115,e,s,gg)
_(f72B,c82B)
_(o62B,f72B)
_(x52B,o62B)
var h92B=_n('view')
_rz(z,h92B,'class',116,e,s,gg)
var o02B=_oz(z,117,e,s,gg)
_(h92B,o02B)
_(x52B,h92B)
_(bI1B,x52B)
}
eH1B.wxXCkey=1
bI1B.wxXCkey=1
_(c0ZB,tG1B)
var cA3B=_n('view')
_rz(z,cA3B,'class',118,e,s,gg)
var oB3B=_n('view')
_rz(z,oB3B,'class',119,e,s,gg)
var lC3B=_oz(z,120,e,s,gg)
_(oB3B,lC3B)
_(cA3B,oB3B)
var aD3B=_n('view')
_rz(z,aD3B,'class',121,e,s,gg)
var tE3B=_oz(z,122,e,s,gg)
_(aD3B,tE3B)
_(cA3B,aD3B)
_(c0ZB,cA3B)
_(lUYB,c0ZB)
}
var eF3B=_mz(z,'image',['class',123,'src',1],[],e,s,gg)
_(oTYB,eF3B)
lUYB.wxXCkey=1
_(r,oTYB)
hQYB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_77";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_77();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/components/order-detail-tips/index.wxml'] = [$gwx97_XC_77, './train/pages/order-view/components/order-detail-tips/index.wxml'];else __wxAppCode__['train/pages/order-view/components/order-detail-tips/index.wxml'] = $gwx97_XC_77( './train/pages/order-view/components/order-detail-tips/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/order-view/components/order-detail-tips/index.wxss'] = setCssToHead([".",[1],"t-mask{background:rgba(0,0,0,.7);bottom:0;left:0;position:fixed;right:0;top:0;transition:all .3s ease;z-index:101}\n.",[1],"t-mask.",[1],"train-fade-transition{opacity:1}\n.",[1],"t-mask.",[1],"train-fade-enter,.",[1],"t-mask.",[1],"train-fade-leave{opacity:0}\n.",[1],"detail-tips-title{background:#fff;border-radius:",[0,10],";color:#000;font-size:",[0,30],";height:",[0,88],";line-height:",[0,88],";margin:",[0,20]," ",[0,12],";padding-left:",[0,24],";position:relative}\n.",[1],"detail-tips-title:after{border-bottom:",[0,2]," solid #888;border-right:",[0,2]," solid #888;content:\x22\x22;display:block;height:",[0,14],";opacity:.7;position:absolute;right:",[0,24],";top:",[0,35],";transform:rotate(-45deg) skew(-1deg,-1deg);width:",[0,14],"}\n.",[1],"detail-tips-content{background:#fff;height:100%;left:0;position:fixed;top:0;transition:all .15s ease-in-out;width:100%;z-index:151}\n.",[1],"detail-tips-content .",[1],"tips-content-title{color:#000;font-size:",[0,34],";margin:",[0,48]," 0;text-align:center}\n.",[1],"detail-tips-content .",[1],"tips-content-info{padding:0 ",[0,32],"}\n.",[1],"detail-tips-content .",[1],"tips-content-info .",[1],"order-code{color:#353535;font-size:",[0,30],";padding-bottom:",[0,24],"}\n.",[1],"detail-tips-content .",[1],"tips-content-info .",[1],"order-code .",[1],"order-code-title{margin-right:",[0,16],"}\n.",[1],"detail-tips-content .",[1],"tips-content-info .",[1],"order-info-item{border-top:",[0,1]," solid #e5e5e5;color:#888;font-size:",[0,26],";padding:",[0,32]," 0}\n.",[1],"detail-tips-content .",[1],"tips-content-info .",[1],"order-info-item .",[1],"order-info-flex:not(:first-child){margin-top:",[0,20],"}\n.",[1],"detail-tips-content .",[1],"tips-content-info .",[1],"order-total-price{font-size:",[0,30],"}\n.",[1],"detail-tips-content .",[1],"tips-content-info .",[1],"order-info-flex{display:flex}\n.",[1],"detail-tips-content .",[1],"tips-content-info .",[1],"order-info-flex .",[1],"flex-left{flex:1}\n.",[1],"detail-tips-content .",[1],"tips-content-info .",[1],"order-info-flex .",[1],"flex-left .",[1],"seat-title{margin-right:",[0,16],"}\n.",[1],"detail-tips-content .",[1],"tips-content-info .",[1],"order-info-flex .",[1],"total-price-title{color:#333}\n.",[1],"detail-tips-content .",[1],"tips-content-info .",[1],"order-info-flex .",[1],"total-price-num{color:#ff7710}\n.",[1],"detail-tips-content .",[1],"order-detail-close{bottom:",[0,96],";display:block;height:",[0,44],";left:50%;margin-left:",[0,-22],";position:fixed;width:",[0,44],"}\n.",[1],"order-detail-animation{transform:translate(0,100%)}\n.",[1],"detail-tips-content.",[1],"for-grab-detail{background-color:#f5f5f5}\n.",[1],"grab-detail{background:#fff;position:relative;width:100%}\n.",[1],"grab-detail::after{border-bottom:",[0,2]," solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scaleY(.5) translateZ(0);transform-origin:left bottom;width:100%;z-index:10}\n.",[1],"grab-detail + .",[1],"grab-detail::before{border-top:",[0,2]," solid #e6e6e6;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n.",[1],"grab-detail + .",[1],"grab-detail{margin-top:",[0,20],"}\n.",[1],"grab-detail \x3e .",[1],"title{color:#000;font-size:",[0,34],";line-height:24px;padding:",[0,30]," ",[0,30]," 0;text-align:left}\n.",[1],"grab-detail-list{color:#333;font-size:",[0,30],";margin:0 ",[0,30],"}\n.",[1],"grab-detail-item{display:flex;line-height:",[0,42],";padding:",[0,28]," 0;position:relative}\n.",[1],"grab-detail-item + .",[1],"grab-detail-item::before{border-top:",[0,1]," solid #e5e5e5;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n.",[1],"grab-detail-item \x3e .",[1],"label{color:#666;display:flex}\n.",[1],"grab-detail-item \x3e .",[1],"text{word-wrap:break-word;flex:1;overflow:hidden;text-align:right;word-break:break-all}\n.",[1],"grab-detail \x3e .",[1],"footer{align-items:center;display:flex;font-size:",[0,34],";letter-spacing:",[0,-.54],";line-height:",[0,42],";margin:0 ",[0,30],";padding:",[0,28]," 0;position:relative}\n.",[1],"grab-detail \x3e .",[1],"footer::before{border-top:",[0,2]," solid #e5e5e5;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n.",[1],"grab-detail \x3e .",[1],"footer \x3e .",[1],"label{color:#333}\n.",[1],"grab-detail \x3e .",[1],"footer \x3e .",[1],"text{color:#ff9a14;flex:1;letter-spacing:",[0,-.58],";text-align:right}\n.",[1],"breadcrumb + .",[1],"breadcrumb::before{color:#ccc;content:\x22/\x22}\n",],undefined,{path:"./train/pages/order-view/components/order-detail-tips/index.wxss"});
}$gwx97_XC_78=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_78 || [];
function gz$gwx97_XC_78_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_78_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_78_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_78_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'refund-passenger'])
Z([[2,'!'],[[6],[[7],[3,'refundTicket']],[3,'isShowRefundPass']]])
Z([3,'refund-passenger-btn'])
Z([3,'closeRefundPassHandler'])
Z([3,'btn-cancel'])
Z([3,'取消'])
Z([3,'refund-passenger-title'])
Z([3,'选择需要退票的乘车人'])
Z([3,'saveRefundPassHandler'])
Z([3,'btn-confirm'])
Z([3,'确认'])
Z([3,'refund-passenger-tips-info'])
Z([3,'*若您已换取纸质车票，请持乘车人有效身份证件原件到火车站售票窗口办理退票'])
Z([3,'passenger-list-content'])
Z([3,'true'])
Z([3,'ticket'])
Z([[6],[[7],[3,'refundTicket']],[3,'allRefundTickets']])
Z([3,'unique'])
Z([3,'selectRefundPassengerHandler'])
Z([[2,'?:'],[[2,'!=='],[[6],[[7],[3,'ticket']],[3,'canNotReturnType']],[1,0]],[1,'can-not-refund passenger'],[1,'passenger']])
Z([[7],[3,'ticket']])
Z([3,'passenger-selected-option'])
Z([3,'passenger-checked'])
Z([[2,'?:'],[[6],[[7],[3,'ticket']],[3,'checked']],[1,'https://p0.meituan.net/travelcube/7d063a4633b47b2f266938328a4684ea562.png@36w_36h_80q'],[1,'https://p0.meituan.net/travelcube/0ece63fd5eb000a11c71010de54acb95336.png@36w_36h_80q']])
Z([3,'passenger-info-edit'])
Z([3,'passenger-info'])
Z([3,'passenger-name-type'])
Z([3,'name'])
Z([a,[[6],[[7],[3,'ticket']],[3,'passenger_name']]])
Z([3,'type'])
Z([a,[[6],[[7],[3,'ticket']],[3,'ticket_type_name']]])
Z([3,'passenger-no'])
Z([3,'person-num'])
Z([a,[3,' '],[[6],[[7],[3,'ticket']],[3,'passenger_id_type_name']],[3,' '],[[6],[[7],[3,'ticket']],[3,'passenger_id_no']],[3,' ']])
Z(z[3])
Z([3,'refund-passenger-mask'])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_78_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_78_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_78=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_78=true;
var x=['./train/pages/order-view/components/refund-passenger/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_78_1()
var oH3B=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var xI3B=_n('view')
_rz(z,xI3B,'class',2,e,s,gg)
var oJ3B=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var fK3B=_oz(z,5,e,s,gg)
_(oJ3B,fK3B)
_(xI3B,oJ3B)
var cL3B=_n('text')
_rz(z,cL3B,'class',6,e,s,gg)
var hM3B=_oz(z,7,e,s,gg)
_(cL3B,hM3B)
_(xI3B,cL3B)
var oN3B=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
var cO3B=_oz(z,10,e,s,gg)
_(oN3B,cO3B)
_(xI3B,oN3B)
_(oH3B,xI3B)
var oP3B=_n('view')
_rz(z,oP3B,'class',11,e,s,gg)
var lQ3B=_oz(z,12,e,s,gg)
_(oP3B,lQ3B)
_(oH3B,oP3B)
var aR3B=_mz(z,'scroll-view',['class',13,'scrollY',1],[],e,s,gg)
var tS3B=_v()
_(aR3B,tS3B)
var eT3B=function(oV3B,bU3B,xW3B,gg){
var fY3B=_mz(z,'view',['bindtap',18,'class',1,'data-ticket',2],[],oV3B,bU3B,gg)
var cZ3B=_n('view')
_rz(z,cZ3B,'class',21,oV3B,bU3B,gg)
var h13B=_mz(z,'image',['class',22,'src',1],[],oV3B,bU3B,gg)
_(cZ3B,h13B)
_(fY3B,cZ3B)
var o23B=_n('view')
_rz(z,o23B,'class',24,oV3B,bU3B,gg)
var c33B=_n('view')
_rz(z,c33B,'class',25,oV3B,bU3B,gg)
var o43B=_n('view')
_rz(z,o43B,'class',26,oV3B,bU3B,gg)
var l53B=_n('text')
_rz(z,l53B,'class',27,oV3B,bU3B,gg)
var a63B=_oz(z,28,oV3B,bU3B,gg)
_(l53B,a63B)
_(o43B,l53B)
var t73B=_n('text')
_rz(z,t73B,'class',29,oV3B,bU3B,gg)
var e83B=_oz(z,30,oV3B,bU3B,gg)
_(t73B,e83B)
_(o43B,t73B)
_(c33B,o43B)
var b93B=_n('view')
_rz(z,b93B,'class',31,oV3B,bU3B,gg)
var o03B=_n('text')
_rz(z,o03B,'class',32,oV3B,bU3B,gg)
var xA4B=_oz(z,33,oV3B,bU3B,gg)
_(o03B,xA4B)
_(b93B,o03B)
_(c33B,b93B)
_(o23B,c33B)
_(fY3B,o23B)
_(xW3B,fY3B)
return xW3B
}
tS3B.wxXCkey=4
_2z(z,16,eT3B,e,s,gg,tS3B,'ticket','index','unique')
_(oH3B,aR3B)
_(r,oH3B)
var oB4B=_mz(z,'view',['bindtap',34,'class',1,'hidden',2],[],e,s,gg)
_(r,oB4B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_78";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_78();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/components/refund-passenger/index.wxml'] = [$gwx97_XC_78, './train/pages/order-view/components/refund-passenger/index.wxml'];else __wxAppCode__['train/pages/order-view/components/refund-passenger/index.wxml'] = $gwx97_XC_78( './train/pages/order-view/components/refund-passenger/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/order-view/components/refund-passenger/index.wxss'] = setCssToHead([".",[1],"refund-passenger-mask{background:#000;height:100%;left:0;opacity:.5;position:fixed;top:0;width:100%;z-index:100}\n.",[1],"refund-passenger{background:#fff;bottom:0;left:0;position:fixed;width:100%;z-index:101}\n.",[1],"refund-passenger .",[1],"refund-passenger-btn{color:#888;font-size:",[0,30],";height:",[0,96],";line-height:",[0,96],";text-align:center}\n.",[1],"refund-passenger .",[1],"refund-passenger-btn .",[1],"btn-cancel{float:left;width:15%}\n.",[1],"refund-passenger .",[1],"refund-passenger-btn .",[1],"refund-passenger-title{color:#353535;font-size:",[0,34],";text-align:center}\n.",[1],"refund-passenger .",[1],"refund-passenger-btn .",[1],"btn-confirm{color:#f24e4c;float:right;width:15%}\n.",[1],"refund-passenger .",[1],"refund-passenger-tips-info{border-bottom:",[0,1]," solid #eee;border-top:",[0,1]," solid #eee;color:#888;font-size:",[0,24],";line-height:",[0,34],";padding:",[0,14]," ",[0,32],"}\n.",[1],"refund-passenger .",[1],"passenger-list-opr{border-bottom:",[0,1]," solid #eee;border-top:",[0,1]," solid #eee;box-sizing:border-box;color:#f24e4c;display:flex;height:",[0,96],";line-height:",[0,96],"}\n.",[1],"refund-passenger .",[1],"passenger-list-opr .",[1],"opr-btn{flex:1;font-size:",[0,34],";text-align:center}\n.",[1],"refund-passenger .",[1],"passenger-list-opr .",[1],"opr-btn .",[1],"icon-add{display:inline-block;height:",[0,36],";margin-right:",[0,12],";width:",[0,36],"}\n.",[1],"refund-passenger .",[1],"passenger-list-content{max-height:",[0,528],"}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger{box-sizing:border-box;display:flex;height:",[0,132],"}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger .",[1],"passenger-selected-option{line-height:",[0,132],";text-align:center;width:",[0,100],"}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger .",[1],"passenger-selected-option .",[1],"passenger-checked{display:inline-block;height:",[0,36],";width:",[0,36],"}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger:not(:last-child) .",[1],"passenger-info-edit{border-bottom:1px solid #eee}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger .",[1],"passenger-info-edit{display:flex;flex:1}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger .",[1],"passenger-info-edit .",[1],"passenger-info{flex:1}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger .",[1],"passenger-info-edit .",[1],"passenger-info .",[1],"passenger-name-type{margin-top:",[0,26],"}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger .",[1],"passenger-info-edit .",[1],"passenger-info .",[1],"passenger-name-type .",[1],"name{color:#000;font-size:",[0,30],"}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger .",[1],"passenger-info-edit .",[1],"passenger-info .",[1],"passenger-name-type .",[1],"type{color:#888;font-size:",[0,26],";margin-left:",[0,12],"}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger .",[1],"passenger-info-edit .",[1],"passenger-info .",[1],"passenger-no{color:#888;font-size:",[0,26],";margin-top:",[0,12],"}\n",],undefined,{path:"./train/pages/order-view/components/refund-passenger/index.wxss"});
}$gwx97_XC_79=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_79 || [];
function gz$gwx97_XC_79_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_79_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_79_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_79_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'catchtouchmove'])
Z([[2,'!'],[[6],[[7],[3,'refundTicket']],[3,'isShowRefundTips']]])
Z([3,'refund-tips'])
Z([3,'refund-tips-title'])
Z([3,'退票说明'])
Z([3,'refund-tips-content'])
Z([3,'true'])
Z([3,'refund-tips-item'])
Z([3,'item-label'])
Z([3,'订单金额'])
Z([3,'item-info'])
Z([a,[3,'¥'],[[6],[[6],[[7],[3,'refundTicket']],[3,'refundTips']],[3,'totalPrice']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'refundTicket']],[3,'refundTips']],[3,'promotionMoney']],[1,0]])
Z(z[7])
Z(z[8])
Z([3,'扣除优惠'])
Z(z[10])
Z([a,[3,'- ¥'],[[6],[[6],[[7],[3,'refundTicket']],[3,'refundTips']],[3,'promotionMoney']]])
Z([[6],[[6],[[7],[3,'refundTicket']],[3,'refundTips']],[3,'insteadReturnTicketPrice']])
Z(z[7])
Z(z[8])
Z([3,'跑腿代购费'])
Z(z[10])
Z([a,z[17][1],[[6],[[6],[[7],[3,'refundTicket']],[3,'refundTips']],[3,'insteadReturnTicketPrice']]])
Z(z[7])
Z(z[8])
Z([3,'预计手续费'])
Z(z[10])
Z([a,z[17][1],[[6],[[6],[[7],[3,'refundTicket']],[3,'refundTips']],[3,'chargePrice']]])
Z([3,'refund-tips-item refund-total-price'])
Z(z[8])
Z([3,'预计退款金额'])
Z(z[10])
Z([a,z[11][1],[[6],[[6],[[7],[3,'refundTicket']],[3,'refundTips']],[3,'refundPrice']]])
Z([3,'refund-tips-explain'])
Z([3,'explain-item'])
Z([3,' • 开车前8天（含当日）以上，不收取退票费，7天及以内退票的，开车前48小时以上的按票价5%计，24小时以上、不足48小时的按票价10%计，不足24小时的按票价20%计。手续费最少收取2元。 '])
Z(z[35])
Z([3,'• 开车前48小时-8天期间内，改签至距开车8天以上的其他列车，又在距开车8天前退票的，仍核收5%退票费。'])
Z(z[35])
Z([3,'• 已换取报销凭证的用户，退票后请到火车站售票窗口交回报销凭证办理退款。'])
Z(z[35])
Z([3,'• 退票手续费及最终退款金额以铁路部门实际结果为准，美团不会收取任何手续费。'])
Z(z[35])
Z([3,'• 退票成功后，退款将于3-10个工作日内原路退还。'])
Z([3,'refund-tips-opr'])
Z([3,'refundTipsHandler'])
Z([3,'refund-opr-btn refund-cancel-btn'])
Z([3,'取消'])
Z([3,'confirmRefundHandler'])
Z([3,'refund-opr-btn refund-confirm-btn'])
Z([3,'确认'])
Z(z[46])
Z([3,'refund-tips-mask'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_79_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_79_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_79=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_79=true;
var x=['./train/pages/order-view/components/refund-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_79_1()
var cD4B=_mz(z,'view',['catchtouchmove',0,'hidden',1],[],e,s,gg)
var hE4B=_n('view')
_rz(z,hE4B,'class',2,e,s,gg)
var oF4B=_n('view')
_rz(z,oF4B,'class',3,e,s,gg)
var cG4B=_oz(z,4,e,s,gg)
_(oF4B,cG4B)
_(hE4B,oF4B)
var oH4B=_mz(z,'scroll-view',['class',5,'scrollY',1],[],e,s,gg)
var tK4B=_n('view')
_rz(z,tK4B,'class',7,e,s,gg)
var eL4B=_n('view')
_rz(z,eL4B,'class',8,e,s,gg)
var bM4B=_oz(z,9,e,s,gg)
_(eL4B,bM4B)
_(tK4B,eL4B)
var oN4B=_n('view')
_rz(z,oN4B,'class',10,e,s,gg)
var xO4B=_oz(z,11,e,s,gg)
_(oN4B,xO4B)
_(tK4B,oN4B)
_(oH4B,tK4B)
var lI4B=_v()
_(oH4B,lI4B)
if(_oz(z,12,e,s,gg)){lI4B.wxVkey=1
var oP4B=_n('view')
_rz(z,oP4B,'class',13,e,s,gg)
var fQ4B=_n('view')
_rz(z,fQ4B,'class',14,e,s,gg)
var cR4B=_oz(z,15,e,s,gg)
_(fQ4B,cR4B)
_(oP4B,fQ4B)
var hS4B=_n('view')
_rz(z,hS4B,'class',16,e,s,gg)
var oT4B=_oz(z,17,e,s,gg)
_(hS4B,oT4B)
_(oP4B,hS4B)
_(lI4B,oP4B)
}
var aJ4B=_v()
_(oH4B,aJ4B)
if(_oz(z,18,e,s,gg)){aJ4B.wxVkey=1
var cU4B=_n('view')
_rz(z,cU4B,'class',19,e,s,gg)
var oV4B=_n('view')
_rz(z,oV4B,'class',20,e,s,gg)
var lW4B=_oz(z,21,e,s,gg)
_(oV4B,lW4B)
_(cU4B,oV4B)
var aX4B=_n('view')
_rz(z,aX4B,'class',22,e,s,gg)
var tY4B=_oz(z,23,e,s,gg)
_(aX4B,tY4B)
_(cU4B,aX4B)
_(aJ4B,cU4B)
}
var eZ4B=_n('view')
_rz(z,eZ4B,'class',24,e,s,gg)
var b14B=_n('view')
_rz(z,b14B,'class',25,e,s,gg)
var o24B=_oz(z,26,e,s,gg)
_(b14B,o24B)
_(eZ4B,b14B)
var x34B=_n('view')
_rz(z,x34B,'class',27,e,s,gg)
var o44B=_oz(z,28,e,s,gg)
_(x34B,o44B)
_(eZ4B,x34B)
_(oH4B,eZ4B)
var f54B=_n('view')
_rz(z,f54B,'class',29,e,s,gg)
var c64B=_n('view')
_rz(z,c64B,'class',30,e,s,gg)
var h74B=_oz(z,31,e,s,gg)
_(c64B,h74B)
_(f54B,c64B)
var o84B=_n('view')
_rz(z,o84B,'class',32,e,s,gg)
var c94B=_oz(z,33,e,s,gg)
_(o84B,c94B)
_(f54B,o84B)
_(oH4B,f54B)
var o04B=_n('view')
_rz(z,o04B,'class',34,e,s,gg)
var lA5B=_n('view')
_rz(z,lA5B,'class',35,e,s,gg)
var aB5B=_oz(z,36,e,s,gg)
_(lA5B,aB5B)
_(o04B,lA5B)
var tC5B=_n('view')
_rz(z,tC5B,'class',37,e,s,gg)
var eD5B=_oz(z,38,e,s,gg)
_(tC5B,eD5B)
_(o04B,tC5B)
var bE5B=_n('view')
_rz(z,bE5B,'class',39,e,s,gg)
var oF5B=_oz(z,40,e,s,gg)
_(bE5B,oF5B)
_(o04B,bE5B)
var xG5B=_n('view')
_rz(z,xG5B,'class',41,e,s,gg)
var oH5B=_oz(z,42,e,s,gg)
_(xG5B,oH5B)
_(o04B,xG5B)
var fI5B=_n('view')
_rz(z,fI5B,'class',43,e,s,gg)
var cJ5B=_oz(z,44,e,s,gg)
_(fI5B,cJ5B)
_(o04B,fI5B)
_(oH4B,o04B)
lI4B.wxXCkey=1
aJ4B.wxXCkey=1
_(hE4B,oH4B)
var hK5B=_n('view')
_rz(z,hK5B,'class',45,e,s,gg)
var oL5B=_mz(z,'view',['bindtap',46,'class',1],[],e,s,gg)
var cM5B=_oz(z,48,e,s,gg)
_(oL5B,cM5B)
_(hK5B,oL5B)
var oN5B=_mz(z,'view',['bindtap',49,'class',1],[],e,s,gg)
var lO5B=_oz(z,51,e,s,gg)
_(oN5B,lO5B)
_(hK5B,oN5B)
_(hE4B,hK5B)
_(cD4B,hE4B)
var aP5B=_mz(z,'view',['bindtap',52,'class',1],[],e,s,gg)
_(cD4B,aP5B)
_(r,cD4B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_79";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_79();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/components/refund-tips/index.wxml'] = [$gwx97_XC_79, './train/pages/order-view/components/refund-tips/index.wxml'];else __wxAppCode__['train/pages/order-view/components/refund-tips/index.wxml'] = $gwx97_XC_79( './train/pages/order-view/components/refund-tips/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/order-view/components/refund-tips/index.wxss'] = setCssToHead([".",[1],"refund-tips-mask{background:#000;height:100%;left:0;opacity:.5;position:fixed;top:0;width:100%;z-index:102}\n.",[1],"refund-tips{background:#fff;border-radius:",[0,10],";display:flex;flex-direction:column;height:",[0,800],";left:50%;margin-left:",[0,-280],";margin-top:",[0,-400],";position:fixed;top:50%;width:",[0,560],";z-index:103}\n.",[1],"refund-tips .",[1],"refund-tips-title{color:#000;font-size:",[0,36],";margin:",[0,48]," 0;text-align:center}\n.",[1],"refund-tips .",[1],"refund-tips-content{flex:1;margin-bottom:",[0,98],";overflow-y:auto}\n.",[1],"refund-tips .",[1],"refund-tips-item{display:flex;margin:",[0,12]," ",[0,32]," 0}\n.",[1],"refund-tips .",[1],"refund-tips-item .",[1],"item-label{color:#353535;flex:1;font-size:",[0,30],"}\n.",[1],"refund-tips .",[1],"refund-tips-item .",[1],"item-info{color:#ff7710;font-size:",[0,30],"}\n.",[1],"refund-tips .",[1],"change-money{color:#ff7710;font-size:",[0,22],";margin:",[0,6]," ",[0,32]," 0;text-align:right}\n.",[1],"refund-tips .",[1],"refund-total-price{margin-bottom:",[0,32],"}\n.",[1],"refund-tips .",[1],"refund-tips-explain{border-top:",[0,1]," solid #eee;color:#888;font-size:",[0,24],";margin:0 ",[0,32],";padding:",[0,24]," 0}\n.",[1],"refund-tips .",[1],"refund-tips-explain .",[1],"explain-item{line-height:",[0,34],"}\n.",[1],"refund-tips .",[1],"refund-tips-opr{border-top:",[0,1]," solid #eee;bottom:0;color:#000;display:flex;font-size:",[0,36],";height:",[0,98],";left:0;line-height:",[0,98],";position:absolute;width:100%}\n.",[1],"refund-tips .",[1],"refund-tips-opr .",[1],"refund-opr-btn{flex:1;text-align:center}\n.",[1],"refund-tips .",[1],"refund-tips-opr .",[1],"refund-confirm-btn{border-left:",[0,1]," solid #eee;color:#f24e4c}\n",],undefined,{path:"./train/pages/order-view/components/refund-tips/index.wxss"});
}$gwx97_XC_80=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_80 || [];
function gz$gwx97_XC_80_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'paperReturnInfo']],[3,'isShowPaperReturnInfo']])
Z(z[0])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'paperReturnInfo']],[3,'paperReturnType']],[1,4]],[1,'温馨提示'],[1,'当前无法线上退票']])
Z([3,'refund-desc'])
Z([a,[3,' '],[[6],[[7],[3,'paperReturnInfo']],[3,'returnInterceptPop']],[3,' ']])
Z([[2,'==='],[[6],[[7],[3,'paperReturnInfo']],[3,'paperReturnType']],[1,4]])
Z([3,'modal-bottom-bar'])
Z([3,'cancelRefundTypeHandler'])
Z([3,'modal-confirm-button'])
Z([3,'width: 100%'])
Z([3,'我知道了'])
Z(z[6])
Z(z[7])
Z([3,'modal-cancel-button modal-button'])
Z([3,'前往车站退票'])
Z([3,'confirmRefundTypeHandler'])
Z([3,'modal-confirm-button modal-button'])
Z([3,'跑腿代退¥15/人'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_80=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_80=true;
var x=['./train/pages/order-view/components/refund-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_80_1()
var eR5B=_v()
_(r,eR5B)
if(_oz(z,0,e,s,gg)){eR5B.wxVkey=1
var bS5B=_mz(z,'half-modal',['show',1,'title',1],[],e,s,gg)
var xU5B=_n('view')
_rz(z,xU5B,'class',3,e,s,gg)
var oV5B=_oz(z,4,e,s,gg)
_(xU5B,oV5B)
_(bS5B,xU5B)
var oT5B=_v()
_(bS5B,oT5B)
if(_oz(z,5,e,s,gg)){oT5B.wxVkey=1
var fW5B=_n('view')
_rz(z,fW5B,'class',6,e,s,gg)
var cX5B=_mz(z,'button',['bindtap',7,'class',1,'style',2],[],e,s,gg)
var hY5B=_oz(z,10,e,s,gg)
_(cX5B,hY5B)
_(fW5B,cX5B)
_(oT5B,fW5B)
}
else{oT5B.wxVkey=2
var oZ5B=_n('view')
_rz(z,oZ5B,'class',11,e,s,gg)
var c15B=_mz(z,'button',['bindtap',12,'class',1],[],e,s,gg)
var o25B=_oz(z,14,e,s,gg)
_(c15B,o25B)
_(oZ5B,c15B)
var l35B=_mz(z,'button',['bindtap',15,'class',1],[],e,s,gg)
var a45B=_oz(z,17,e,s,gg)
_(l35B,a45B)
_(oZ5B,l35B)
_(oT5B,oZ5B)
}
oT5B.wxXCkey=1
_(eR5B,bS5B)
}
eR5B.wxXCkey=1
eR5B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_80";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_80();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/components/refund-type/index.wxml'] = [$gwx97_XC_80, './train/pages/order-view/components/refund-type/index.wxml'];else __wxAppCode__['train/pages/order-view/components/refund-type/index.wxml'] = $gwx97_XC_80( './train/pages/order-view/components/refund-type/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/order-view/components/refund-type/index.wxss'] = setCssToHead([".",[1],"refund-desc{min-height:",[0,198],";padding:",[0,24]," ",[0,30]," ",[0,20],"}\n.",[1],"modal-bottom-bar{align-items:flex-end;display:flex;height:",[0,126],";justify-content:space-between;padding:0 ",[0,36],"}\n.",[1],"modal-button{color:#000;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,90],";letter-spacing:0;line-height:",[0,90],";opacity:.84;text-align:center;width:",[0,330],"}\n.",[1],"modal-cancel-button{background:rgba(0,0,0,.06);border-radius:",[0,45],"}\n.",[1],"modal-confirm-button{background-image:linear-gradient(135deg,#ffd100,#ffc60c);border-radius:",[0,45],"}\n",],undefined,{path:"./train/pages/order-view/components/refund-type/index.wxss"});
}$gwx97_XC_81=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_81 || [];
function gz$gwx97_XC_81_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_81_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_81_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_81_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tickets'])
Z([3,'ticket-traincode-info'])
Z([3,'from-station'])
Z([3,'station-name'])
Z([a,[[6],[[7],[3,'detail']],[3,'from_station_name']]])
Z([3,'station-time'])
Z([a,[[6],[[7],[3,'detail']],[3,'departTime']]])
Z([3,'station-date'])
Z([a,[[6],[[7],[3,'detail']],[3,'startDateWeek']]])
Z([3,'showTimeTable'])
Z([3,'traincode-info'])
Z([3,'traincode-name'])
Z([a,[[6],[[7],[3,'detail']],[3,'train_code']]])
Z([3,'traincode-time-table-info'])
Z([3,'traincode-time-table'])
Z([3,'时刻表'])
Z([3,'timetable-arrow'])
Z([3,'https://p0.meituan.net/travelcube/7bb6e96baeffb9604d68f05ca107c618241.png@230w_6h_80q'])
Z(z[11])
Z([a,[[6],[[7],[3,'detail']],[3,'runTime']]])
Z([3,'to-station'])
Z(z[3])
Z([a,[[6],[[7],[3,'detail']],[3,'to_station_name']]])
Z(z[5])
Z([a,[[6],[[7],[3,'detail']],[3,'arriveTime']]])
Z([[6],[[7],[3,'detail']],[3,'dayDiff']])
Z(z[7])
Z([a,[3,'+'],[[6],[[7],[3,'detail']],[3,'dayDiff']]])
Z([3,'ticket'])
Z([[6],[[7],[3,'detail']],[3,'tickets']])
Z([3,'unique'])
Z([3,'ticket-item'])
Z([3,'detail-border'])
Z([3,'left-circle'])
Z([3,'line-dashed'])
Z([3,'right-circle'])
Z([3,'ticket-info'])
Z([3,'ticket-line-item'])
Z([3,'passenger-name-type'])
Z([3,'passenger-name'])
Z([a,[[6],[[7],[3,'ticket']],[3,'passenger_name']]])
Z([a,[[6],[[7],[3,'ticket']],[3,'ticket_type_name']]])
Z([3,'ticket-traininfo'])
Z([a,[[6],[[7],[3,'ticket']],[3,'coach_name']],[[6],[[7],[3,'ticket']],[3,'seat_name']]])
Z(z[37])
Z([3,'passenger-no'])
Z([a,[[6],[[7],[3,'ticket']],[3,'passengerInfo']]])
Z(z[42])
Z([a,[3,' '],[[6],[[7],[3,'ticket']],[3,'seat_type_name']],[3,' ¥'],[[6],[[7],[3,'ticket']],[3,'ticket_price']],[3,' ']])
Z([3,'ticket-status-opr'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'ticket']],[3,'ticket_status_code']],[1,'240']],[[12],[[7],[3,'Boolean']],[[5],[[6],[[7],[3,'ticket']],[3,'return_fail_code']]]]])
Z([3,'showRefundErrorReason'])
Z([3,'ticket-status'])
Z([[7],[3,'ticket']])
Z([3,' 退票失败 \x3e '])
Z([[2,'==='],[[6],[[7],[3,'ticket']],[3,'ticket_status_code']],[1,'200']])
Z([3,'ticket-status--success'])
Z([a,[[6],[[7],[3,'ticket']],[3,'ticket_status_name']]])
Z(z[52])
Z([a,z[57][1]])
Z([[6],[[7],[3,'ticket']],[3,'showChange']])
Z([3,'changeTicketHandler'])
Z([3,'refund-btn'])
Z([[7],[3,'index']])
Z(z[53])
Z([3,' 改签 '])
Z([[2,'==='],[[6],[[7],[3,'ticket']],[3,'refund_flag']],[1,'Y']])
Z([3,'refundTicketHandler'])
Z(z[62])
Z(z[63])
Z(z[53])
Z([3,' 退票 '])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_81_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_81_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_81=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_81=true;
var x=['./train/pages/order-view/components/tickets/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_81_1()
var e65B=_n('view')
_rz(z,e65B,'class',0,e,s,gg)
var b75B=_n('view')
_rz(z,b75B,'class',1,e,s,gg)
var o85B=_n('view')
_rz(z,o85B,'class',2,e,s,gg)
var x95B=_n('view')
_rz(z,x95B,'class',3,e,s,gg)
var o05B=_oz(z,4,e,s,gg)
_(x95B,o05B)
_(o85B,x95B)
var fA6B=_n('view')
_rz(z,fA6B,'class',5,e,s,gg)
var cB6B=_oz(z,6,e,s,gg)
_(fA6B,cB6B)
_(o85B,fA6B)
var hC6B=_n('view')
_rz(z,hC6B,'class',7,e,s,gg)
var oD6B=_oz(z,8,e,s,gg)
_(hC6B,oD6B)
_(o85B,hC6B)
_(b75B,o85B)
var cE6B=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var oF6B=_n('view')
_rz(z,oF6B,'class',11,e,s,gg)
var lG6B=_oz(z,12,e,s,gg)
_(oF6B,lG6B)
_(cE6B,oF6B)
var aH6B=_n('view')
_rz(z,aH6B,'class',13,e,s,gg)
var tI6B=_n('view')
_rz(z,tI6B,'class',14,e,s,gg)
var eJ6B=_oz(z,15,e,s,gg)
_(tI6B,eJ6B)
_(aH6B,tI6B)
var bK6B=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
_(aH6B,bK6B)
_(cE6B,aH6B)
var oL6B=_n('view')
_rz(z,oL6B,'class',18,e,s,gg)
var xM6B=_oz(z,19,e,s,gg)
_(oL6B,xM6B)
_(cE6B,oL6B)
_(b75B,cE6B)
var oN6B=_n('view')
_rz(z,oN6B,'class',20,e,s,gg)
var cP6B=_n('view')
_rz(z,cP6B,'class',21,e,s,gg)
var hQ6B=_oz(z,22,e,s,gg)
_(cP6B,hQ6B)
_(oN6B,cP6B)
var oR6B=_n('view')
_rz(z,oR6B,'class',23,e,s,gg)
var cS6B=_oz(z,24,e,s,gg)
_(oR6B,cS6B)
_(oN6B,oR6B)
var fO6B=_v()
_(oN6B,fO6B)
if(_oz(z,25,e,s,gg)){fO6B.wxVkey=1
var oT6B=_n('view')
_rz(z,oT6B,'class',26,e,s,gg)
var lU6B=_oz(z,27,e,s,gg)
_(oT6B,lU6B)
_(fO6B,oT6B)
}
fO6B.wxXCkey=1
_(b75B,oN6B)
_(e65B,b75B)
var aV6B=_v()
_(e65B,aV6B)
var tW6B=function(bY6B,eX6B,oZ6B,gg){
var o26B=_n('view')
_rz(z,o26B,'class',31,bY6B,eX6B,gg)
var f36B=_n('view')
_rz(z,f36B,'class',32,bY6B,eX6B,gg)
var c46B=_n('view')
_rz(z,c46B,'class',33,bY6B,eX6B,gg)
_(f36B,c46B)
var h56B=_n('view')
_rz(z,h56B,'class',34,bY6B,eX6B,gg)
_(f36B,h56B)
var o66B=_n('view')
_rz(z,o66B,'class',35,bY6B,eX6B,gg)
_(f36B,o66B)
_(o26B,f36B)
var c76B=_n('view')
_rz(z,c76B,'class',36,bY6B,eX6B,gg)
var o86B=_n('view')
_rz(z,o86B,'class',37,bY6B,eX6B,gg)
var l96B=_n('view')
_rz(z,l96B,'class',38,bY6B,eX6B,gg)
var a06B=_n('text')
_rz(z,a06B,'class',39,bY6B,eX6B,gg)
var tA7B=_oz(z,40,bY6B,eX6B,gg)
_(a06B,tA7B)
_(l96B,a06B)
var eB7B=_n('text')
var bC7B=_oz(z,41,bY6B,eX6B,gg)
_(eB7B,bC7B)
_(l96B,eB7B)
_(o86B,l96B)
var oD7B=_n('view')
_rz(z,oD7B,'class',42,bY6B,eX6B,gg)
var xE7B=_oz(z,43,bY6B,eX6B,gg)
_(oD7B,xE7B)
_(o86B,oD7B)
_(c76B,o86B)
var oF7B=_n('view')
_rz(z,oF7B,'class',44,bY6B,eX6B,gg)
var fG7B=_n('view')
_rz(z,fG7B,'class',45,bY6B,eX6B,gg)
var cH7B=_oz(z,46,bY6B,eX6B,gg)
_(fG7B,cH7B)
_(oF7B,fG7B)
var hI7B=_n('view')
_rz(z,hI7B,'class',47,bY6B,eX6B,gg)
var oJ7B=_oz(z,48,bY6B,eX6B,gg)
_(hI7B,oJ7B)
_(oF7B,hI7B)
_(c76B,oF7B)
var cK7B=_n('view')
_rz(z,cK7B,'class',49,bY6B,eX6B,gg)
var oL7B=_v()
_(cK7B,oL7B)
if(_oz(z,50,bY6B,eX6B,gg)){oL7B.wxVkey=1
var tO7B=_mz(z,'view',['bindtap',51,'class',1,'data-ticket',2],[],bY6B,eX6B,gg)
var eP7B=_oz(z,54,bY6B,eX6B,gg)
_(tO7B,eP7B)
_(oL7B,tO7B)
}
else if(_oz(z,55,bY6B,eX6B,gg)){oL7B.wxVkey=2
var bQ7B=_n('view')
_rz(z,bQ7B,'class',56,bY6B,eX6B,gg)
var oR7B=_oz(z,57,bY6B,eX6B,gg)
_(bQ7B,oR7B)
_(oL7B,bQ7B)
}
else{oL7B.wxVkey=3
var xS7B=_n('view')
_rz(z,xS7B,'class',58,bY6B,eX6B,gg)
var oT7B=_oz(z,59,bY6B,eX6B,gg)
_(xS7B,oT7B)
_(oL7B,xS7B)
}
var lM7B=_v()
_(cK7B,lM7B)
if(_oz(z,60,bY6B,eX6B,gg)){lM7B.wxVkey=1
var fU7B=_mz(z,'view',['bindtap',61,'class',1,'data-index',2,'data-ticket',3],[],bY6B,eX6B,gg)
var cV7B=_oz(z,65,bY6B,eX6B,gg)
_(fU7B,cV7B)
_(lM7B,fU7B)
}
var aN7B=_v()
_(cK7B,aN7B)
if(_oz(z,66,bY6B,eX6B,gg)){aN7B.wxVkey=1
var hW7B=_mz(z,'view',['bindtap',67,'class',1,'data-index',2,'data-ticket',3],[],bY6B,eX6B,gg)
var oX7B=_oz(z,71,bY6B,eX6B,gg)
_(hW7B,oX7B)
_(aN7B,hW7B)
}
oL7B.wxXCkey=1
lM7B.wxXCkey=1
aN7B.wxXCkey=1
_(c76B,cK7B)
_(o26B,c76B)
_(oZ6B,o26B)
return oZ6B
}
aV6B.wxXCkey=2
_2z(z,29,tW6B,e,s,gg,aV6B,'ticket','index','unique')
_(r,e65B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_81";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_81();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/components/tickets/index.wxml'] = [$gwx97_XC_81, './train/pages/order-view/components/tickets/index.wxml'];else __wxAppCode__['train/pages/order-view/components/tickets/index.wxml'] = $gwx97_XC_81( './train/pages/order-view/components/tickets/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/order-view/components/tickets/index.wxss'] = setCssToHead([".",[1],"tickets{box-sizing:border-box;margin-top:",[0,20],";overflow-x:hidden;width:100%}\n.",[1],"tickets .",[1],"ticket-code{color:#000;font-size:",[0,30],";padding:",[0,40]," ",[0,24]," ",[0,24],"}\n.",[1],"tickets .",[1],"ticket-traincode-info{background:#fff;border-top-left-radius:",[0,10],";border-top-right-radius:",[0,10],";color:#000;display:flex;line-height:1;margin:0 ",[0,12],";padding:",[0,32]," ",[0,24]," ",[0,20]," ",[0,32],"}\n.",[1],"tickets .",[1],"ticket-traincode-info .",[1],"station-name{font-size:",[0,30],"}\n.",[1],"tickets .",[1],"ticket-traincode-info .",[1],"station-time{font-size:",[0,48],";padding:",[0,12]," 0}\n.",[1],"tickets .",[1],"ticket-traincode-info .",[1],"station-date{color:#888;font-size:",[0,26],"}\n.",[1],"tickets .",[1],"ticket-traincode-info .",[1],"traincode-info{flex:1;text-align:center}\n.",[1],"tickets .",[1],"ticket-traincode-info .",[1],"traincode-info .",[1],"traincode-name{color:#888;font-size:",[0,22],"}\n.",[1],"tickets .",[1],"ticket-traincode-info .",[1],"traincode-info .",[1],"traincode-time-table-info{border:",[0,2]," solid #353535;border-radius:",[0,100],";color:#353535;font-size:",[0,26],";margin:",[0,16]," auto;padding:",[0,8]," 0;position:relative;width:",[0,130],"}\n.",[1],"tickets .",[1],"ticket-traincode-info .",[1],"traincode-info .",[1],"traincode-time-table-info:after{border-bottom:",[0,2]," solid #353535;border-right:",[0,2]," solid #353535;content:\x22\x22;display:block;height:",[0,10],";position:absolute;right:",[0,16],";top:",[0,15],";transform:rotate(-45deg);width:",[0,10],";z-index:82}\n.",[1],"tickets .",[1],"ticket-traincode-info .",[1],"traincode-info .",[1],"traincode-time-table-info .",[1],"traincode-time-table{background:#fff;border-radius:",[0,100],";position:relative;z-index:81}\n.",[1],"tickets .",[1],"ticket-traincode-info .",[1],"traincode-info .",[1],"traincode-time-table-info .",[1],"timetable-arrow{height:",[0,6],";left:",[0,-45],";position:absolute;top:",[0,18],";width:",[0,230],";z-index:80}\n.",[1],"tickets .",[1],"ticket-traincode-info .",[1],"to-station{text-align:right}\n.",[1],"tickets .",[1],"ticket-item:last-child .",[1],"ticket-info{border-bottom-left-radius:",[0,10],";border-bottom-right-radius:",[0,10],";padding-bottom:",[0,32],"}\n.",[1],"tickets .",[1],"ticket-item .",[1],"detail-border{background:#fff;height:",[0,28],";margin:0 ",[0,12],";position:relative}\n.",[1],"tickets .",[1],"ticket-item .",[1],"detail-border .",[1],"left-circle,.",[1],"tickets .",[1],"ticket-item .",[1],"detail-border .",[1],"right-circle{background:#f4f4f4;border-radius:50%;height:",[0,28],";position:absolute;top:0;width:",[0,28],";z-index:51}\n.",[1],"tickets .",[1],"ticket-item .",[1],"detail-border .",[1],"left-circle{left:",[0,-14],"}\n.",[1],"tickets .",[1],"ticket-item .",[1],"detail-border .",[1],"right-circle{right:",[0,-14],"}\n.",[1],"tickets .",[1],"ticket-item .",[1],"detail-border .",[1],"line-dashed{border-bottom:",[0,2]," dashed #ddd;height:",[0,1],";position:relative;top:",[0,11],";width:100%;z-index:50}\n.",[1],"tickets .",[1],"ticket-item .",[1],"ticket-info{background:#fff;line-height:1;margin:0 ",[0,12],";padding:0 ",[0,24]," ",[0,18],"}\n.",[1],"tickets .",[1],"ticket-item .",[1],"ticket-info .",[1],"ticket-line-item{display:flex;padding-top:",[0,18],"}\n.",[1],"tickets .",[1],"ticket-item .",[1],"ticket-info .",[1],"ticket-line-item .",[1],"ticket-traininfo{text-align:right}\n.",[1],"tickets .",[1],"ticket-item .",[1],"ticket-info .",[1],"ticket-line-item .",[1],"passenger-name-type,.",[1],"tickets .",[1],"ticket-item .",[1],"ticket-info .",[1],"ticket-line-item .",[1],"passenger-no{flex:1}\n.",[1],"tickets .",[1],"ticket-item .",[1],"ticket-info .",[1],"ticket-line-item .",[1],"passenger-name-type{color:#888;font-size:",[0,26],"}\n.",[1],"tickets .",[1],"ticket-item .",[1],"ticket-info .",[1],"ticket-line-item .",[1],"passenger-name-type .",[1],"passenger-name{color:#000;font-size:",[0,30],";margin-right:",[0,12],"}\n.",[1],"tickets .",[1],"ticket-item .",[1],"ticket-info .",[1],"ticket-line-item .",[1],"passenger-no{color:#888;font-size:",[0,26],"}\n.",[1],"tickets .",[1],"ticket-item .",[1],"ticket-info .",[1],"ticket-line-item .",[1],"passenger-no .",[1],"passenger-no-name{margin-right:",[0,12],"}\n.",[1],"tickets .",[1],"ticket-item .",[1],"ticket-info .",[1],"ticket-line-item .",[1],"ticket-traininfo{color:#000;font-size:",[0,26],"}\n.",[1],"tickets .",[1],"ticket-item .",[1],"ticket-info .",[1],"ticket-status-opr{color:#f24e4c;display:flex;padding-top:",[0,32],"}\n.",[1],"tickets .",[1],"ticket-item .",[1],"ticket-info .",[1],"ticket-status-opr .",[1],"ticket-status{flex:1;font-size:",[0,30],";line-height:",[0,46],"}\n.",[1],"tickets .",[1],"ticket-item .",[1],"ticket-info .",[1],"ticket-status-opr .",[1],"refund-btn{align-items:center;border:",[0,1]," solid #f24e4c;border-radius:",[0,6],";display:flex;font-size:",[0,26],";height:",[0,46],";justify-content:center;line-height:",[0,46],";margin-left:",[0,10],";text-align:center;width:",[0,88],"}\n.",[1],"tickets .",[1],"ticket-item .",[1],"ticket-info .",[1],"change-ticket-tips{color:#999;font-size:",[0,24],";padding-top:",[0,24],"}\n",],undefined,{path:"./train/pages/order-view/components/tickets/index.wxss"});
}$gwx97_XC_82=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_82 || [];
function gz$gwx97_XC_82_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_82_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_82_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_82_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'tips']],[3,'isShow']])
Z([3,'tipsClickHandler'])
Z([3,'order-tips'])
Z([3,'ticket-status'])
Z([a,[[6],[[7],[3,'detail']],[3,'order_status_name']]])
Z([3,'ticket-tips'])
Z([a,[[6],[[7],[3,'tips']],[3,'descripe']]])
Z([3,'countdown-time'])
Z([[6],[[7],[3,'tips']],[3,'isShowCountdown']])
Z([a,[[6],[[7],[3,'countdown']],[3,'showTime']]])
Z([[6],[[7],[3,'tips']],[3,'hasArrow']])
Z([3,'order-arrow'])
Z([3,'ticket-code'])
Z([[6],[[7],[3,'detail']],[3,'order_id_12306']])
Z([a,[3,'取票号：'],[[6],[[7],[3,'detail']],[3,'order_id_12306']]])
Z([a,[3,'订单号：'],[[6],[[7],[3,'detail']],[3,'order_id']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_82_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_82_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_82=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_82=true;
var x=['./train/pages/order-view/components/tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_82_1()
var oZ7B=_v()
_(r,oZ7B)
if(_oz(z,0,e,s,gg)){oZ7B.wxVkey=1
var l17B=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var a27B=_n('view')
_rz(z,a27B,'class',3,e,s,gg)
var t37B=_oz(z,4,e,s,gg)
_(a27B,t37B)
_(l17B,a27B)
var e47B=_n('view')
_rz(z,e47B,'class',5,e,s,gg)
var o67B=_n('text')
var x77B=_oz(z,6,e,s,gg)
_(o67B,x77B)
_(e47B,o67B)
var o87B=_n('text')
_rz(z,o87B,'class',7,e,s,gg)
var f97B=_v()
_(o87B,f97B)
if(_oz(z,8,e,s,gg)){f97B.wxVkey=1
var c07B=_n('text')
var hA8B=_oz(z,9,e,s,gg)
_(c07B,hA8B)
_(f97B,c07B)
}
f97B.wxXCkey=1
_(e47B,o87B)
var b57B=_v()
_(e47B,b57B)
if(_oz(z,10,e,s,gg)){b57B.wxVkey=1
var oB8B=_n('view')
_rz(z,oB8B,'class',11,e,s,gg)
_(b57B,oB8B)
}
b57B.wxXCkey=1
_(l17B,e47B)
var cC8B=_n('view')
_rz(z,cC8B,'class',12,e,s,gg)
var oD8B=_v()
_(cC8B,oD8B)
if(_oz(z,13,e,s,gg)){oD8B.wxVkey=1
var lE8B=_n('text')
var aF8B=_oz(z,14,e,s,gg)
_(lE8B,aF8B)
_(oD8B,lE8B)
}
else{oD8B.wxVkey=2
var tG8B=_n('text')
var eH8B=_oz(z,15,e,s,gg)
_(tG8B,eH8B)
_(oD8B,tG8B)
}
oD8B.wxXCkey=1
_(l17B,cC8B)
_(oZ7B,l17B)
}
oZ7B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_82";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_82();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/components/tips/index.wxml'] = [$gwx97_XC_82, './train/pages/order-view/components/tips/index.wxml'];else __wxAppCode__['train/pages/order-view/components/tips/index.wxml'] = $gwx97_XC_82( './train/pages/order-view/components/tips/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/order-view/components/tips/index.wxss'] = setCssToHead([".",[1],"order-tips{background:#fff;color:#888;font-size:",[0,24],";line-height:1;margin-bottom:",[0,20],";padding:",[0,32],";position:relative}\n.",[1],"order-tips .",[1],"order-arrow{border-bottom:",[0,2]," solid #888;border-right:",[0,2]," solid #888;height:",[0,14],";position:absolute;right:0;top:0;transform:rotate(-45deg);width:",[0,14],"}\n.",[1],"order-tips .",[1],"countdown-time{color:#f24e4c}\n.",[1],"order-tips .",[1],"ticket-status{color:#000;font-size:",[0,40],"}\n.",[1],"order-tips .",[1],"ticket-tips{margin-top:",[0,20],";position:relative}\n.",[1],"order-tips .",[1],"ticket-code{margin-top:",[0,16],";position:relative}\n",],undefined,{path:"./train/pages/order-view/components/tips/index.wxss"});
}$gwx97_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_83 || [];
function gz$gwx97_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'page '],[[2,'?:'],[[6],[[7],[3,'tips']],[3,'hasCancel']],[1,'has-cancel'],[1,'']]])
Z([[7],[3,'isOrderExpired']])
Z([[7],[3,'errorTips']])
Z([3,'page-content'])
Z([3,'tipsClickHandler'])
Z([[7],[3,'countdown']])
Z([[7],[3,'detail']])
Z([[7],[3,'tips']])
Z([3,'changeTicketHandler'])
Z([3,'refundTicketHandler'])
Z([3,'showTimeTable'])
Z(z[6])
Z([3,'detailTipsHandler'])
Z(z[6])
Z([[7],[3,'orderDetailTips']])
Z([[6],[[7],[3,'tips']],[3,'hasCancel']])
Z([3,'cancelOrderHandler'])
Z([3,'cancel-btn'])
Z([3,'取消订单'])
Z([[6],[[7],[3,'tips']],[3,'hasDelete']])
Z([3,'hideOrderHandler'])
Z([3,'delete-btn'])
Z([3,'删除订单'])
Z([[6],[[7],[3,'tips']],[3,'hasPay']])
Z([3,'showPayDetailHandler'])
Z([3,'submitOrderHandler'])
Z([[7],[3,'orderCoupon']])
Z([[6],[[7],[3,'payDetail']],[3,'orderPrice']])
Z([[7],[3,'payDetail']])
Z([[7],[3,'payDetailText']])
Z([3,'timeTableHandler'])
Z([[7],[3,'timeTable']])
Z([3,'confirmRefundHandler'])
Z([3,'refundTipsHandler'])
Z([[7],[3,'refundTicket']])
Z([3,'closeRefundPassHandler'])
Z([3,'saveRefundPassHandler'])
Z([3,'selectRefundPassengerHandler'])
Z(z[34])
Z([3,'cancelRefundTypeHandler'])
Z([3,'confirmRefundTypeHandler'])
Z([[7],[3,'paperReturnInfo']])
Z([[2,'||'],[[7],[3,'showRebook']],[[7],[3,'showBuyReturn']]])
Z([3,'tab'])
Z([[7],[3,'showRebook']])
Z([3,'rebook'])
Z([3,'tab-item'])
Z([3,'tab-text'])
Z([3,'重新预定'])
Z([[7],[3,'showBuyReturn']])
Z([3,'buyReturn'])
Z(z[46])
Z(z[47])
Z([3,'预定返程'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_83=true;
var x=['./train/pages/order-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_83_1()
var oJ8B=_n('view')
_rz(z,oJ8B,'class',0,e,s,gg)
var xK8B=_v()
_(oJ8B,xK8B)
if(_oz(z,1,e,s,gg)){xK8B.wxVkey=1
var oL8B=_n('error-page')
_rz(z,oL8B,'errorTips',2,e,s,gg)
_(xK8B,oL8B)
}
else{xK8B.wxVkey=2
var cN8B=_n('view')
_rz(z,cN8B,'class',3,e,s,gg)
var oR8B=_mz(z,'tips',['bind:tipsClickHandler',4,'countdown',1,'detail',2,'tips',3],[],e,s,gg)
_(cN8B,oR8B)
var lS8B=_mz(z,'tickets',['bind:changeTicketHandler',8,'bind:refundTicketHandler',1,'bind:showTimeTable',2,'detail',3],[],e,s,gg)
_(cN8B,lS8B)
var aT8B=_mz(z,'order-detail-tips',['bind:detailTipsHandler',12,'detail',1,'orderDetailTips',2],[],e,s,gg)
_(cN8B,aT8B)
var hO8B=_v()
_(cN8B,hO8B)
if(_oz(z,15,e,s,gg)){hO8B.wxVkey=1
var tU8B=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
var eV8B=_oz(z,18,e,s,gg)
_(tU8B,eV8B)
_(hO8B,tU8B)
}
var oP8B=_v()
_(cN8B,oP8B)
if(_oz(z,19,e,s,gg)){oP8B.wxVkey=1
var bW8B=_mz(z,'view',['bindtap',20,'class',1],[],e,s,gg)
var oX8B=_oz(z,22,e,s,gg)
_(bW8B,oX8B)
_(oP8B,bW8B)
}
var cQ8B=_v()
_(cN8B,cQ8B)
if(_oz(z,23,e,s,gg)){cQ8B.wxVkey=1
var xY8B=_mz(z,'pay-detail',['bindshowPayDetail',24,'bindsubmitOrder',1,'orderCoupon',2,'orderPrice',3,'payDetail',4,'payDetailText',5],[],e,s,gg)
_(cQ8B,xY8B)
}
var oZ8B=_mz(z,'time-table',['bind:closeTimeTable',30,'timeTable',1],[],e,s,gg)
_(cN8B,oZ8B)
var f18B=_mz(z,'refund-tips',['bind:confirmRefundHandler',32,'bind:refundTipsHandler',1,'refundTicket',2],[],e,s,gg)
_(cN8B,f18B)
var c28B=_mz(z,'refund-passenger',['bind:closeRefundPassHandler',35,'bind:saveRefundPassHandler',1,'bind:selectRefundPassengerHandler',2,'refundTicket',3],[],e,s,gg)
_(cN8B,c28B)
var h38B=_mz(z,'refund-type',['bind:cancelRefundTypeHandler',39,'bind:confirmRefundTypeHandler',1,'paperReturnInfo',2],[],e,s,gg)
_(cN8B,h38B)
hO8B.wxXCkey=1
oP8B.wxXCkey=1
cQ8B.wxXCkey=1
cQ8B.wxXCkey=3
_(xK8B,cN8B)
var fM8B=_v()
_(xK8B,fM8B)
if(_oz(z,42,e,s,gg)){fM8B.wxVkey=1
var o48B=_n('view')
_rz(z,o48B,'class',43,e,s,gg)
var c58B=_v()
_(o48B,c58B)
if(_oz(z,44,e,s,gg)){c58B.wxVkey=1
var l78B=_mz(z,'view',['bindtap',45,'class',1],[],e,s,gg)
var a88B=_n('view')
_rz(z,a88B,'class',47,e,s,gg)
var t98B=_oz(z,48,e,s,gg)
_(a88B,t98B)
_(l78B,a88B)
_(c58B,l78B)
}
var o68B=_v()
_(o48B,o68B)
if(_oz(z,49,e,s,gg)){o68B.wxVkey=1
var e08B=_mz(z,'view',['bindtap',50,'class',1],[],e,s,gg)
var bA9B=_n('view')
_rz(z,bA9B,'class',52,e,s,gg)
var oB9B=_oz(z,53,e,s,gg)
_(bA9B,oB9B)
_(e08B,bA9B)
_(o68B,e08B)
}
c58B.wxXCkey=1
o68B.wxXCkey=1
_(fM8B,o48B)
}
fM8B.wxXCkey=1
}
xK8B.wxXCkey=1
xK8B.wxXCkey=3
xK8B.wxXCkey=3
_(r,oJ8B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/index.wxml'] = [$gwx97_XC_83, './train/pages/order-view/index.wxml'];else __wxAppCode__['train/pages/order-view/index.wxml'] = $gwx97_XC_83( './train/pages/order-view/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/order-view/index.wxss'] = setCssToHead([".",[1],"page{background-color:#f4f4f4;display:flex;flex-direction:column;height:100vh}\n.",[1],"page .",[1],"cancel-btn,.",[1],"page .",[1],"delete-btn{border:1px solid #ccc;border-radius:",[0,6],";color:#666;font-size:",[0,32],";height:",[0,70],";line-height:",[0,70],";margin:",[0,60]," auto;text-align:center;width:",[0,360],"}\n.",[1],"page .",[1],"tab{align-items:center;background-color:#fff;border-top:1px solid #e5e5e5;display:flex;font-size:",[0,30],";height:",[0,103],";padding:0 0 calc(constant(safe-area-inset-bottom) / 2);width:100%;z-index:99}\n.",[1],"page .",[1],"tab .",[1],"tab-item{color:#005ade;flex:1;font-weight:700;text-align:center}\n.",[1],"page .",[1],"tab .",[1],"tab-item wx-image{height:",[0,40],";margin:",[0,14]," 0;width:",[0,40],"}\n.",[1],"page-content{flex:1;min-height:0;overflow-y:scroll}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/order-view/index.wxss:1:562)",{path:"./train/pages/order-view/index.wxss"});
}$gwx97_XC_84=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_84 || [];
function gz$gwx97_XC_84_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_84_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_84_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_84_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'savePassengerHandler'])
Z([3,'passenger-form'])
Z([3,'section'])
Z([3,'section-label passenger-name'])
Z([3,'姓名'])
Z([3,'noticeTipsHandler'])
Z([3,'question-mask'])
Z([3,'https://p0.meituan.net/travelcube/46ffa11339b8500c75406cc983ec6500448.png@26w_26h_80q'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'operation']],[1,'edit']],[1,'passenger-disabled'],[1,'']])
Z([[2,'==='],[[7],[3,'operation']],[1,'edit']])
Z([3,'passenger_name'])
Z([3,'须与证件姓名一致'])
Z([3,'passenger-placeholder'])
Z([3,'text'])
Z([[6],[[7],[3,'passenger']],[3,'passenger_name']])
Z(z[3])
Z([3,'section-label passenger-id-type'])
Z([3,'证件类型'])
Z([3,'passenger-disabled'])
Z([3,'true'])
Z([3,'passenger_id_type_name'])
Z(z[14])
Z([[6],[[7],[3,'passenger']],[3,'passenger_id_type_name']])
Z(z[3])
Z([3,'section-label passenger-id'])
Z([3,'证件号码'])
Z(z[9])
Z([[2,'&&'],[[2,'==='],[[7],[3,'operation']],[1,'edit']],[[2,'!'],[[6],[[7],[3,'passenger']],[3,'needFillIdInfo']]]])
Z([3,'passenger_id_no'])
Z([3,'请输入证件号码'])
Z(z[13])
Z([3,'idcard'])
Z([[6],[[7],[3,'passenger']],[3,'passenger_id_no']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'operation']],[1,'edit']],[[6],[[7],[3,'passenger']],[3,'needFillIdInfo']]])
Z([3,'section-tip'])
Z([3,'待补全'])
Z(z[3])
Z([3,'section-label passenger-type'])
Z([3,'乘客类型'])
Z(z[19])
Z(z[20])
Z(z[14])
Z([[2,'?:'],[[2,'==='],[[7],[3,'operation']],[1,'edit']],[[6],[[7],[3,'passenger']],[3,'passenger_type_name']],[1,'成人']])
Z(z[3])
Z(z[17])
Z([3,'手机号码'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'operation']],[1,'edit']],[[6],[[7],[3,'passenger']],[3,'needFillPhoneNumber']]])
Z([3,'mobileNo'])
Z([3,'请输入手机号码'])
Z(z[13])
Z([3,'number'])
Z([[6],[[7],[3,'passenger']],[3,'mobileNo']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'passenger']],[3,'mobileStatus']],[1,0]],[[2,'!'],[[6],[[7],[3,'passenger']],[3,'needFillPhoneNumber']]]])
Z(z[35])
Z([3,' 待核验 '])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'passenger']],[3,'mobileStatus']],[1,0]],[[2,'!'],[[6],[[7],[3,'passenger']],[3,'needFillPhoneNumber']]]],[[6],[[7],[3,'reminderTip']],[3,'showTips']]],[[6],[[7],[3,'reminderTip']],[3,'notMandatoryCheckDesc']]])
Z([3,'phone-tip'])
Z([a,[[6],[[7],[3,'reminderTip']],[3,'notMandatoryCheckDesc']]])
Z([3,'submit-btn'])
Z([3,'submit'])
Z([3,'确定'])
Z(z[10])
Z([3,'delPassengerHandler'])
Z([3,'delete-btn'])
Z([3,' 删除当前乘车人 '])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'||'],[[6],[[7],[3,'passenger']],[3,'needFillPhoneNumber']],[[2,'==='],[[7],[3,'operation']],[1,'add']]],[[6],[[7],[3,'reminderTip']],[3,'showTips']]],[[6],[[7],[3,'reminderTip']],[3,'reminderDesc']]],[[6],[[7],[3,'reminderTip']],[3,'childAndSeniorsDesc']]])
Z([3,'bottom-tip'])
Z([[6],[[7],[3,'reminderTip']],[3,'reminderDesc']])
Z([a,[3,'· '],[[6],[[7],[3,'reminderTip']],[3,'reminderDesc']]])
Z([[6],[[7],[3,'reminderTip']],[3,'childAndSeniorsDesc']])
Z([a,[3,' · '],[[6],[[7],[3,'reminderTip']],[3,'childAndSeniorsDesc']],[3,' ']])
Z([[6],[[7],[3,'tips']],[3,'title']])
Z([[9],[[8],'tips',[[7],[3,'tips']]],[[8],'isShowTips',[[7],[3,'isShowTips']]]])
Z([3,'notice-tips'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_84_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_84_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_84=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_84=true;
var x=['./train/pages/passenger/index.wxml','./notice-tips/notice-tips.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_84_1()
var oD9B=e_[x[0]].i
_ai(oD9B,x[1],e_,x[0],1,1)
var cF9B=_n('view')
_rz(z,cF9B,'class',0,e,s,gg)
var hG9B=_n('form')
_rz(z,hG9B,'bindsubmit',1,e,s,gg)
var lK9B=_n('view')
_rz(z,lK9B,'class',2,e,s,gg)
var aL9B=_n('view')
_rz(z,aL9B,'class',3,e,s,gg)
var tM9B=_n('text')
_rz(z,tM9B,'class',4,e,s,gg)
var eN9B=_oz(z,5,e,s,gg)
_(tM9B,eN9B)
_(aL9B,tM9B)
var bO9B=_mz(z,'image',['catchtap',6,'class',1,'src',2],[],e,s,gg)
_(aL9B,bO9B)
var oP9B=_mz(z,'input',['class',9,'disabled',1,'name',2,'placeholder',3,'placeholderClass',4,'type',5,'value',6],[],e,s,gg)
_(aL9B,oP9B)
_(lK9B,aL9B)
var xQ9B=_n('view')
_rz(z,xQ9B,'class',16,e,s,gg)
var oR9B=_n('text')
_rz(z,oR9B,'class',17,e,s,gg)
var fS9B=_oz(z,18,e,s,gg)
_(oR9B,fS9B)
_(xQ9B,oR9B)
var cT9B=_mz(z,'input',['class',19,'disabled',1,'name',2,'type',3,'value',4],[],e,s,gg)
_(xQ9B,cT9B)
_(lK9B,xQ9B)
var hU9B=_n('view')
_rz(z,hU9B,'class',24,e,s,gg)
var cW9B=_n('text')
_rz(z,cW9B,'class',25,e,s,gg)
var oX9B=_oz(z,26,e,s,gg)
_(cW9B,oX9B)
_(hU9B,cW9B)
var lY9B=_mz(z,'input',['class',27,'disabled',1,'name',2,'placeholder',3,'placeholderClass',4,'type',5,'value',6],[],e,s,gg)
_(hU9B,lY9B)
var oV9B=_v()
_(hU9B,oV9B)
if(_oz(z,34,e,s,gg)){oV9B.wxVkey=1
var aZ9B=_n('text')
_rz(z,aZ9B,'class',35,e,s,gg)
var t19B=_oz(z,36,e,s,gg)
_(aZ9B,t19B)
_(oV9B,aZ9B)
}
oV9B.wxXCkey=1
_(lK9B,hU9B)
var e29B=_n('view')
_rz(z,e29B,'class',37,e,s,gg)
var b39B=_n('text')
_rz(z,b39B,'class',38,e,s,gg)
var o49B=_oz(z,39,e,s,gg)
_(b39B,o49B)
_(e29B,b39B)
var x59B=_mz(z,'input',['class',40,'disabled',1,'type',2,'value',3],[],e,s,gg)
_(e29B,x59B)
_(lK9B,e29B)
var o69B=_n('view')
_rz(z,o69B,'class',44,e,s,gg)
var c89B=_n('text')
_rz(z,c89B,'class',45,e,s,gg)
var h99B=_oz(z,46,e,s,gg)
_(c89B,h99B)
_(o69B,c89B)
var o09B=_mz(z,'input',['focus',47,'name',1,'placeholder',2,'placeholderClass',3,'type',4,'value',5],[],e,s,gg)
_(o69B,o09B)
var f79B=_v()
_(o69B,f79B)
if(_oz(z,53,e,s,gg)){f79B.wxVkey=1
var cA0B=_n('text')
_rz(z,cA0B,'class',54,e,s,gg)
var oB0B=_oz(z,55,e,s,gg)
_(cA0B,oB0B)
_(f79B,cA0B)
}
f79B.wxXCkey=1
_(lK9B,o69B)
_(hG9B,lK9B)
var oH9B=_v()
_(hG9B,oH9B)
if(_oz(z,56,e,s,gg)){oH9B.wxVkey=1
var lC0B=_n('view')
_rz(z,lC0B,'class',57,e,s,gg)
var aD0B=_n('text')
var tE0B=_oz(z,58,e,s,gg)
_(aD0B,tE0B)
_(lC0B,aD0B)
_(oH9B,lC0B)
}
var eF0B=_mz(z,'button',['class',59,'formType',1],[],e,s,gg)
var bG0B=_oz(z,61,e,s,gg)
_(eF0B,bG0B)
_(hG9B,eF0B)
var cI9B=_v()
_(hG9B,cI9B)
if(_oz(z,62,e,s,gg)){cI9B.wxVkey=1
var oH0B=_mz(z,'button',['bindtap',63,'class',1],[],e,s,gg)
var xI0B=_oz(z,65,e,s,gg)
_(oH0B,xI0B)
_(cI9B,oH0B)
}
var oJ9B=_v()
_(hG9B,oJ9B)
if(_oz(z,66,e,s,gg)){oJ9B.wxVkey=1
var oJ0B=_n('view')
_rz(z,oJ0B,'class',67,e,s,gg)
var fK0B=_v()
_(oJ0B,fK0B)
if(_oz(z,68,e,s,gg)){fK0B.wxVkey=1
var hM0B=_n('text')
var oN0B=_oz(z,69,e,s,gg)
_(hM0B,oN0B)
_(fK0B,hM0B)
}
var cL0B=_v()
_(oJ0B,cL0B)
if(_oz(z,70,e,s,gg)){cL0B.wxVkey=1
var cO0B=_n('text')
var oP0B=_oz(z,71,e,s,gg)
_(cO0B,oP0B)
_(cL0B,cO0B)
}
fK0B.wxXCkey=1
cL0B.wxXCkey=1
_(oJ9B,oJ0B)
}
oH9B.wxXCkey=1
cI9B.wxXCkey=1
oJ9B.wxXCkey=1
_(cF9B,hG9B)
_(r,cF9B)
var fE9B=_v()
_(r,fE9B)
if(_oz(z,72,e,s,gg)){fE9B.wxVkey=1
var lQ0B=_v()
_(fE9B,lQ0B)
var aR0B=_oz(z,74,e,s,gg)
var tS0B=_gd(x[0],aR0B,e_,d_)
if(tS0B){
var eT0B=_1z(z,73,e,s,gg) || {}
var cur_globalf=gg.f
lQ0B.wxXCkey=3
tS0B(eT0B,eT0B,lQ0B,gg)
gg.f=cur_globalf
}
else _w(aR0B,x[0],1,2830)
}
fE9B.wxXCkey=1
oD9B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_84";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_84();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/passenger/index.wxml'] = [$gwx97_XC_84, './train/pages/passenger/index.wxml'];else __wxAppCode__['train/pages/passenger/index.wxml'] = $gwx97_XC_84( './train/pages/passenger/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/passenger/index.wxss'] = setCssToHead([[2,"./train/pages/passenger/notice-tips/notice-tips.wxss"],".",[1],"page{background-color:#f4f4f4;height:100vh;min-height:100vh;padding-top:",[0,20],"}\n.",[1],"page .",[1],"passenger-form{background:#fff;padding-left:",[0,32],"}\n.",[1],"page .",[1],"passenger-form .",[1],"question-mask{height:",[0,26],";padding:",[0,31]," ",[0,19],";width:",[0,26],"}\n.",[1],"page .",[1],"passenger-form .",[1],"section{color:#000;display:flex;font-size:",[0,30],";height:",[0,88],";line-height:",[0,88],";padding-right:",[0,32],"}\n.",[1],"page .",[1],"passenger-form .",[1],"section:not(:last-child){border-bottom:",[0,1]," solid #eee}\n.",[1],"page .",[1],"passenger-form .",[1],"section .",[1],"section-label{color:#888}\n.",[1],"page .",[1],"passenger-form .",[1],"section .",[1],"section-tip{color:#dd3429}\n.",[1],"page .",[1],"passenger-form .",[1],"section wx-input{color:#000;flex:1;font-size:",[0,30],";height:",[0,88],";margin-left:",[0,44],";vertical-align:middle}\n.",[1],"page .",[1],"passenger-form .",[1],"section .",[1],"passenger-disabled{-webkit-text-fill-color:#000}\n.",[1],"page .",[1],"passenger-form .",[1],"section wx-picker{flex:1}\n.",[1],"page .",[1],"passenger-form .",[1],"section wx-picker .",[1],"picker{width:100%}\n.",[1],"page .",[1],"passenger-form .",[1],"section .",[1],"passenger-placeholder{color:#b2b2b2}\n.",[1],"page .",[1],"submit-btn{background:#f24e4c;color:#fff;margin:",[0,60]," ",[0,32]," 0}\n.",[1],"page .",[1],"delete-btn,.",[1],"page .",[1],"submit-btn{box-sizing:box-sizing;font-size:",[0,36],";height:",[0,94],";line-height:",[0,94],"}\n.",[1],"page .",[1],"delete-btn{border:",[0,2]," solid;box-sizing:border-box;color:#f24e4c;margin:",[0,32]," ",[0,32]," 0}\n.",[1],"page .",[1],"bottom-tip{color:rgba(0,0,0,.42);font-size:",[0,27],";margin-top:",[0,30],";padding-left:",[0,32],";padding-right:",[0,32],"}\n.",[1],"page .",[1],"bottom-tip wx-text{display:block}\n.",[1],"page .",[1],"phone-tip{color:#dd3429;font-size:",[0,27],";margin-top:",[0,20],";padding-left:",[0,30],";text-align:left}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/passenger/index.wxss:1:381)",{path:"./train/pages/passenger/index.wxss"});
}$gwx97_XC_85=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_85 || [];
function gz$gwx97_XC_85_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_85_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_85_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_85_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([[7],[3,'scrollTop']])
Z([3,'q1'])
Z([3,'title'])
Z([3,'1. 为什么会预订失败？'])
Z([3,'list-item'])
Z([3,'“无票”导致预订失败：您在下单时选择了余票紧张（如：仅剩3张）的座席，则有可能因排队人数超过余票数导致出票失败，请您尽量选择余票较为充裕的车次进行购买。'])
Z(z[5])
Z([3,'“与已购车票行程冲突”导致预订失败：铁路客服中心于2014年12月26日发布新规定，为防止利用他人身份信息在网上囤票倒票，售票系统将不接受行程冲突的购票，如果旅客再次购票时被提示与前次购票行程冲突，则需要将已购车票办理改签或退票后重新购买。'])
Z(z[5])
Z([3,'“身份信息待核验”导致预订失败：互联网购票实行实名验证，首先，请确保您在订单中填写的乘车人姓名、证件号码等信息与证件保持一致。其次，若您的订单中有首次乘坐火车的乘客，请先凭有效证件到火车站或代售点办理核验，否则可能出票失败。'])
Z(z[5])
Z([3,'“系统繁忙”导致预订失败：重要节假日可能因“系统繁忙”导致预订失败，您可以尝试重新下单预订。'])
Z(z[5])
Z([3,'铁路局规定一个12306账户一天内3次申请车票成功后取消订单，当天将无法继续在12306购票。您可以更换12306账号购票，或等待第二天再预订。'])
Z([3,'q2'])
Z(z[3])
Z([3,'2. 为什么会退票失败？'])
Z(z[5])
Z([3,'旅游旺季，为防止网上囤票倒票，给广大旅客创造一个公平的购票环境，部分热门车次暂停办理线上退票、改签和变更到站等变更业务，请持购票时使用的乘车人有效身份证件原件到任意车站办理。'])
Z(z[5])
Z([3,'您已换取纸质车票，不能进行在线退票，在线退票会返回失败。需持购票时使用的乘车人有效身份证件原件到任意车站办理。'])
Z(z[5])
Z([3,'若以上原因均不符，则可能是因系统异常造成的退票失败，敬请谅解，请持购票时使用的乘车人有效身份证件原件到就近车站办理。'])
Z([3,'q3'])
Z(z[3])
Z([3,'3. 为什么会有差额票款？'])
Z(z[5])
Z([3,'您预订卧铺时，上、中、下铺随机出票，暂收下铺票价，出票成功后，差额票款3-10个工作日内返还您的支付账户。'])
Z(z[5])
Z([3,'您预订儿童票、学生票时，暂收全价，出票成功后，会根据实际票价将差额票款于3-10个工作日内返还至您的支付账户。'])
Z([3,'q4'])
Z(z[3])
Z([3,'4. 退票手续费如何计算？'])
Z(z[5])
Z([3,'开车前15天（不含）以上退票的，不收取退票费。'])
Z(z[5])
Z([3,'票面乘车站开车时间前48小时以上的按票价5%计；24小时以上、不足48小时的按票价10%计；不足24小时的按票价20%计'])
Z(z[5])
Z([3,'开车前48小时～15天期间内，改签或变更到站至距开车15天以上的其他列车，又在距开车15天前退票的，仍核收5%的退票费。'])
Z(z[5])
Z([3,'办理车票改签或“变更到站”时，新车票票价低于原车票的，退还差额，对差额部分核收退票费并执行现行退票费标准。'])
Z(z[5])
Z([3,'上述计算的尾数以0.5元为单位，尾数小于0.25元的舍去、0.25元以上且小于0.75元的计为0.5元、0.75元以上的进为1元。退票手续费最低按2元计收。'])
Z(z[5])
Z([3,'改签或变更到站后的车票乘车日期在春运期间的，退票时一律按开车时间前不足24小时标准核收退票费'])
Z([3,'q5'])
Z(z[3])
Z([3,'5. 退款退到什么账户、多久到账？'])
Z(z[5])
Z([3,'退款会原路退回，即退回您支付时使用的银行卡/支付宝/微信账户中，会在3-10个工作日内到账。'])
Z([3,'q6'])
Z(z[3])
Z([3,'6. 原路退款的过程是什么，为何需要3－10个工作日？'])
Z(z[5])
Z([3,'退款返回给美团支付平台，需要1个工作日。'])
Z(z[5])
Z([3,'美团支付平台返还给银行，需要1－3个工作日。'])
Z(z[5])
Z([3,'银行将款项退至个人账户，需要约3－10个工作日。'])
Z([3,'q7'])
Z(z[3])
Z([3,'7. 线上退票未收到退款怎么办？'])
Z(z[5])
Z([3,'通过互联网购票成功后退票需在线提交，根据购票时支付方式的不同，退款到账时间也不同，请先查看发生退款的火车票订单中的退款进度，如果退款已从美团退出，请按如下方式查询支付账户到账进度： '])
Z([3,'ul2'])
Z(z[5])
Z([3,'银行卡查询退款，请您登录网上银行或致电银行客服查询。'])
Z(z[5])
Z([3,'支付宝查询退款，请您登录支付宝，进入\x22账单-筛选退款\x22查询。'])
Z(z[5])
Z([3,'微信查询退款，请您登录微信，进入\x22我的钱包-交易记录\x22查询。'])
Z(z[5])
Z([3,'如果退款还未从美团退出，请您耐心等待，或致电美团客服10107888咨询。'])
Z(z[5])
Z([3,'如果订单退款详情中无退款记录，则铁路局退款还未到达美团，请您耐心等待。'])
Z([3,'q8'])
Z(z[3])
Z([3,'8. 窗口退票未收到退款怎么办？'])
Z(z[5])
Z([3,'在互联网上购票成功后换取纸质票，并在车站窗口办理退票的，应退票款会在15个工作日由铁路局退回给美团，美团会在3个工作日内退回至您原购票时使用的支付账户。根据您使用的支付方式的不同，退款到账时间也不同，您可查看发生退款的火车票订单中的退款详情了解进度。'])
Z(z[5])
Z(z[75])
Z(z[5])
Z([3,'如果订单退款详情中退款记录显示退款已从美团退出，请按如下方式查询您的支付账户的到账情况： '])
Z(z[65])
Z(z[5])
Z(z[67])
Z(z[5])
Z(z[69])
Z(z[5])
Z(z[71])
Z(z[5])
Z(z[73])
Z([3,'q9'])
Z(z[3])
Z([3,'9. 线上改签、变更到站如何收取手续费？'])
Z(z[5])
Z([3,'改签、变更到站后新车票票价高于原车票时，支付新车票全额票款后，原车票票款会在3-10个工作日退回原购票时所使用的支付账户；'])
Z(z[5])
Z([3,'改签、变更到站后新车票票价低于原车票时，退还差额，对差额部分核收退票费（按现行退票费标准收取，参见上文【退票手续费如何计算？】），应退票款会在3-10个工作日内退回原购票时所使用的支付账户。'])
Z(z[5])
Z([3,'改签、变更到站后新车票票价等于原车票时，无需支付费用。'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_85_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_85_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_85=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_85=true;
var x=['./train/pages/refund-terms/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_85_1()
var oV0B=_n('view')
_rz(z,oV0B,'class',0,e,s,gg)
var xW0B=_mz(z,'scroll-view',['scrollWithAnimation',-1,'scrollY',-1,'scrollIntoView',1],[],e,s,gg)
var oX0B=_n('view')
_rz(z,oX0B,'id',2,e,s,gg)
var fY0B=_n('view')
_rz(z,fY0B,'class',3,e,s,gg)
var cZ0B=_oz(z,4,e,s,gg)
_(fY0B,cZ0B)
_(oX0B,fY0B)
var h10B=_n('view')
_rz(z,h10B,'class',5,e,s,gg)
var o20B=_oz(z,6,e,s,gg)
_(h10B,o20B)
_(oX0B,h10B)
var c30B=_n('view')
_rz(z,c30B,'class',7,e,s,gg)
var o40B=_oz(z,8,e,s,gg)
_(c30B,o40B)
_(oX0B,c30B)
var l50B=_n('view')
_rz(z,l50B,'class',9,e,s,gg)
var a60B=_oz(z,10,e,s,gg)
_(l50B,a60B)
_(oX0B,l50B)
var t70B=_n('view')
_rz(z,t70B,'class',11,e,s,gg)
var e80B=_oz(z,12,e,s,gg)
_(t70B,e80B)
_(oX0B,t70B)
var b90B=_n('view')
_rz(z,b90B,'class',13,e,s,gg)
var o00B=_oz(z,14,e,s,gg)
_(b90B,o00B)
_(oX0B,b90B)
_(xW0B,oX0B)
var xAAC=_n('view')
_rz(z,xAAC,'id',15,e,s,gg)
var oBAC=_n('view')
_rz(z,oBAC,'class',16,e,s,gg)
var fCAC=_oz(z,17,e,s,gg)
_(oBAC,fCAC)
_(xAAC,oBAC)
var cDAC=_n('view')
_rz(z,cDAC,'class',18,e,s,gg)
var hEAC=_oz(z,19,e,s,gg)
_(cDAC,hEAC)
_(xAAC,cDAC)
var oFAC=_n('view')
_rz(z,oFAC,'class',20,e,s,gg)
var cGAC=_oz(z,21,e,s,gg)
_(oFAC,cGAC)
_(xAAC,oFAC)
var oHAC=_n('view')
_rz(z,oHAC,'class',22,e,s,gg)
var lIAC=_oz(z,23,e,s,gg)
_(oHAC,lIAC)
_(xAAC,oHAC)
_(xW0B,xAAC)
var aJAC=_n('view')
_rz(z,aJAC,'id',24,e,s,gg)
var tKAC=_n('view')
_rz(z,tKAC,'class',25,e,s,gg)
var eLAC=_oz(z,26,e,s,gg)
_(tKAC,eLAC)
_(aJAC,tKAC)
var bMAC=_n('view')
_rz(z,bMAC,'class',27,e,s,gg)
var oNAC=_oz(z,28,e,s,gg)
_(bMAC,oNAC)
_(aJAC,bMAC)
var xOAC=_n('view')
_rz(z,xOAC,'class',29,e,s,gg)
var oPAC=_oz(z,30,e,s,gg)
_(xOAC,oPAC)
_(aJAC,xOAC)
_(xW0B,aJAC)
var fQAC=_n('view')
_rz(z,fQAC,'id',31,e,s,gg)
var cRAC=_n('view')
_rz(z,cRAC,'class',32,e,s,gg)
var hSAC=_oz(z,33,e,s,gg)
_(cRAC,hSAC)
_(fQAC,cRAC)
var oTAC=_n('view')
_rz(z,oTAC,'class',34,e,s,gg)
var cUAC=_oz(z,35,e,s,gg)
_(oTAC,cUAC)
_(fQAC,oTAC)
var oVAC=_n('view')
_rz(z,oVAC,'class',36,e,s,gg)
var lWAC=_oz(z,37,e,s,gg)
_(oVAC,lWAC)
_(fQAC,oVAC)
var aXAC=_n('view')
_rz(z,aXAC,'class',38,e,s,gg)
var tYAC=_oz(z,39,e,s,gg)
_(aXAC,tYAC)
_(fQAC,aXAC)
var eZAC=_n('view')
_rz(z,eZAC,'class',40,e,s,gg)
var b1AC=_oz(z,41,e,s,gg)
_(eZAC,b1AC)
_(fQAC,eZAC)
var o2AC=_n('view')
_rz(z,o2AC,'class',42,e,s,gg)
var x3AC=_oz(z,43,e,s,gg)
_(o2AC,x3AC)
_(fQAC,o2AC)
var o4AC=_n('view')
_rz(z,o4AC,'class',44,e,s,gg)
var f5AC=_oz(z,45,e,s,gg)
_(o4AC,f5AC)
_(fQAC,o4AC)
_(xW0B,fQAC)
var c6AC=_n('view')
_rz(z,c6AC,'id',46,e,s,gg)
var h7AC=_n('view')
_rz(z,h7AC,'class',47,e,s,gg)
var o8AC=_oz(z,48,e,s,gg)
_(h7AC,o8AC)
_(c6AC,h7AC)
var c9AC=_n('view')
_rz(z,c9AC,'class',49,e,s,gg)
var o0AC=_oz(z,50,e,s,gg)
_(c9AC,o0AC)
_(c6AC,c9AC)
_(xW0B,c6AC)
var lABC=_n('view')
_rz(z,lABC,'id',51,e,s,gg)
var aBBC=_n('view')
_rz(z,aBBC,'class',52,e,s,gg)
var tCBC=_oz(z,53,e,s,gg)
_(aBBC,tCBC)
_(lABC,aBBC)
var eDBC=_n('view')
_rz(z,eDBC,'class',54,e,s,gg)
var bEBC=_oz(z,55,e,s,gg)
_(eDBC,bEBC)
_(lABC,eDBC)
var oFBC=_n('view')
_rz(z,oFBC,'class',56,e,s,gg)
var xGBC=_oz(z,57,e,s,gg)
_(oFBC,xGBC)
_(lABC,oFBC)
var oHBC=_n('view')
_rz(z,oHBC,'class',58,e,s,gg)
var fIBC=_oz(z,59,e,s,gg)
_(oHBC,fIBC)
_(lABC,oHBC)
_(xW0B,lABC)
var cJBC=_n('view')
_rz(z,cJBC,'id',60,e,s,gg)
var hKBC=_n('view')
_rz(z,hKBC,'class',61,e,s,gg)
var oLBC=_oz(z,62,e,s,gg)
_(hKBC,oLBC)
_(cJBC,hKBC)
var cMBC=_n('view')
_rz(z,cMBC,'class',63,e,s,gg)
var oNBC=_oz(z,64,e,s,gg)
_(cMBC,oNBC)
var lOBC=_n('view')
_rz(z,lOBC,'class',65,e,s,gg)
var aPBC=_n('view')
_rz(z,aPBC,'class',66,e,s,gg)
var tQBC=_oz(z,67,e,s,gg)
_(aPBC,tQBC)
_(lOBC,aPBC)
var eRBC=_n('view')
_rz(z,eRBC,'class',68,e,s,gg)
var bSBC=_oz(z,69,e,s,gg)
_(eRBC,bSBC)
_(lOBC,eRBC)
var oTBC=_n('view')
_rz(z,oTBC,'class',70,e,s,gg)
var xUBC=_oz(z,71,e,s,gg)
_(oTBC,xUBC)
_(lOBC,oTBC)
_(cMBC,lOBC)
_(cJBC,cMBC)
var oVBC=_n('view')
_rz(z,oVBC,'class',72,e,s,gg)
var fWBC=_oz(z,73,e,s,gg)
_(oVBC,fWBC)
_(cJBC,oVBC)
var cXBC=_n('view')
_rz(z,cXBC,'class',74,e,s,gg)
var hYBC=_oz(z,75,e,s,gg)
_(cXBC,hYBC)
_(cJBC,cXBC)
_(xW0B,cJBC)
var oZBC=_n('view')
_rz(z,oZBC,'id',76,e,s,gg)
var c1BC=_n('view')
_rz(z,c1BC,'class',77,e,s,gg)
var o2BC=_oz(z,78,e,s,gg)
_(c1BC,o2BC)
_(oZBC,c1BC)
var l3BC=_n('view')
_rz(z,l3BC,'class',79,e,s,gg)
var a4BC=_oz(z,80,e,s,gg)
_(l3BC,a4BC)
_(oZBC,l3BC)
var t5BC=_n('view')
_rz(z,t5BC,'class',81,e,s,gg)
var e6BC=_oz(z,82,e,s,gg)
_(t5BC,e6BC)
_(oZBC,t5BC)
var b7BC=_n('view')
_rz(z,b7BC,'class',83,e,s,gg)
var o8BC=_oz(z,84,e,s,gg)
_(b7BC,o8BC)
var x9BC=_n('view')
_rz(z,x9BC,'class',85,e,s,gg)
var o0BC=_n('view')
_rz(z,o0BC,'class',86,e,s,gg)
var fACC=_oz(z,87,e,s,gg)
_(o0BC,fACC)
_(x9BC,o0BC)
var cBCC=_n('view')
_rz(z,cBCC,'class',88,e,s,gg)
var hCCC=_oz(z,89,e,s,gg)
_(cBCC,hCCC)
_(x9BC,cBCC)
var oDCC=_n('view')
_rz(z,oDCC,'class',90,e,s,gg)
var cECC=_oz(z,91,e,s,gg)
_(oDCC,cECC)
_(x9BC,oDCC)
_(b7BC,x9BC)
_(oZBC,b7BC)
var oFCC=_n('view')
_rz(z,oFCC,'class',92,e,s,gg)
var lGCC=_oz(z,93,e,s,gg)
_(oFCC,lGCC)
_(oZBC,oFCC)
_(xW0B,oZBC)
var aHCC=_n('view')
_rz(z,aHCC,'id',94,e,s,gg)
var tICC=_n('view')
_rz(z,tICC,'class',95,e,s,gg)
var eJCC=_oz(z,96,e,s,gg)
_(tICC,eJCC)
_(aHCC,tICC)
var bKCC=_n('view')
_rz(z,bKCC,'class',97,e,s,gg)
var oLCC=_oz(z,98,e,s,gg)
_(bKCC,oLCC)
_(aHCC,bKCC)
var xMCC=_n('view')
_rz(z,xMCC,'class',99,e,s,gg)
var oNCC=_oz(z,100,e,s,gg)
_(xMCC,oNCC)
_(aHCC,xMCC)
var fOCC=_n('view')
_rz(z,fOCC,'class',101,e,s,gg)
var cPCC=_oz(z,102,e,s,gg)
_(fOCC,cPCC)
_(aHCC,fOCC)
_(xW0B,aHCC)
_(oV0B,xW0B)
_(r,oV0B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_85";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_85();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/refund-terms/index.wxml'] = [$gwx97_XC_85, './train/pages/refund-terms/index.wxml'];else __wxAppCode__['train/pages/refund-terms/index.wxml'] = $gwx97_XC_85( './train/pages/refund-terms/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/refund-terms/index.wxss'] = setCssToHead([".",[1],"page,body{height:100%}\nwx-scroll-view{height:100%;line-height:",[0,40],"}\nwx-scroll-view .",[1],"title{color:#333;font-size:",[0,28],";padding:",[0,32],"}\nwx-scroll-view .",[1],"list-item{color:#666;font-size:",[0,24],";padding:0 ",[0,32]," ",[0,16]," ",[0,52],";position:relative}\nwx-scroll-view .",[1],"list-item:before{background:#c8c8c8;border-radius:",[0,20],";content:\x22\x22;display:inline-block;height:",[0,8],";left:",[0,30],";position:absolute;top:",[0,15],";width:",[0,8],"}\nwx-scroll-view .",[1],"ul2{line-height:",[0,40],"}\nwx-scroll-view .",[1],"ul2 .",[1],"list-item{padding:0 0 0 ",[0,20],"}\nwx-scroll-view .",[1],"ul2 .",[1],"list-item:before{background-color:#fff;border:",[0,1]," solid #666;left:",[0,2],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/refund-terms/index.wxss:1:468)",{path:"./train/pages/refund-terms/index.wxss"});
}$gwx97_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_86 || [];
function gz$gwx97_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_86_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'refund-info'])
Z([3,'总退款'])
Z([3,'price-number'])
Z([a,[[6],[[7],[3,'refundDetail']],[3,'refund_total_money']],[3,'元']])
Z([a,[3,'，共'],[[6],[[7],[3,'refundDetail']],[3,'refund_total_count']],[3,'笔']])
Z([3,'ticket-list'])
Z([[6],[[7],[3,'refundDetail']],[3,'list']])
Z([[6],[[7],[3,'item']],[3,'refund_no']])
Z([3,'ticket'])
Z([3,'info'])
Z([3,'price'])
Z([3,'退票退款：'])
Z([3,'refund-price'])
Z([3,'¥'])
Z([3,'price-num'])
Z([a,[[6],[[7],[3,'item']],[3,'refund_money']]])
Z([3,'time'])
Z([a,[3,'退票时间：'],[[6],[[7],[3,'item']],[3,'refund_time_show']]])
Z([3,'states'])
Z([a,[[6],[[7],[3,'item']],[3,'refund_status_name']]])
Z([3,'questions'])
Z([3,'header'])
Z([3,'title'])
Z([3,'常见问题'])
Z([3,'go'])
Z([3,'more'])
Z([3,'q1'])
Z([3,'查看更多'])
Z([3,'question-list'])
Z(z[25])
Z([3,'question-item'])
Z([3,'q5'])
Z([3,'退款什么时候到账？'])
Z(z[25])
Z(z[31])
Z([3,'q4'])
Z([3,'退款手续费如何收取？'])
Z(z[25])
Z(z[31])
Z([3,'q7'])
Z([3,'退款失败怎么办？'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_86=true;
var x=['./train/pages/refund/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_86_1()
var oRCC=_n('view')
_rz(z,oRCC,'class',0,e,s,gg)
var cSCC=_n('view')
_rz(z,cSCC,'class',1,e,s,gg)
var oTCC=_n('view')
var lUCC=_oz(z,2,e,s,gg)
_(oTCC,lUCC)
var aVCC=_n('text')
_rz(z,aVCC,'class',3,e,s,gg)
var tWCC=_oz(z,4,e,s,gg)
_(aVCC,tWCC)
_(oTCC,aVCC)
var eXCC=_oz(z,5,e,s,gg)
_(oTCC,eXCC)
_(cSCC,oTCC)
_(oRCC,cSCC)
var bYCC=_n('view')
_rz(z,bYCC,'class',6,e,s,gg)
var oZCC=_v()
_(bYCC,oZCC)
var x1CC=function(f3CC,o2CC,c4CC,gg){
var o6CC=_n('view')
_rz(z,o6CC,'class',9,f3CC,o2CC,gg)
var c7CC=_n('view')
_rz(z,c7CC,'class',10,f3CC,o2CC,gg)
var o8CC=_n('view')
_rz(z,o8CC,'class',11,f3CC,o2CC,gg)
var l9CC=_oz(z,12,f3CC,o2CC,gg)
_(o8CC,l9CC)
var a0CC=_n('view')
_rz(z,a0CC,'class',13,f3CC,o2CC,gg)
var tADC=_oz(z,14,f3CC,o2CC,gg)
_(a0CC,tADC)
var eBDC=_n('text')
_rz(z,eBDC,'class',15,f3CC,o2CC,gg)
var bCDC=_oz(z,16,f3CC,o2CC,gg)
_(eBDC,bCDC)
_(a0CC,eBDC)
_(o8CC,a0CC)
_(c7CC,o8CC)
var oDDC=_n('view')
_rz(z,oDDC,'class',17,f3CC,o2CC,gg)
var xEDC=_oz(z,18,f3CC,o2CC,gg)
_(oDDC,xEDC)
_(c7CC,oDDC)
_(o6CC,c7CC)
var oFDC=_n('view')
_rz(z,oFDC,'class',19,f3CC,o2CC,gg)
var fGDC=_oz(z,20,f3CC,o2CC,gg)
_(oFDC,fGDC)
_(o6CC,oFDC)
_(c4CC,o6CC)
return c4CC
}
oZCC.wxXCkey=2
_2z(z,7,x1CC,e,s,gg,oZCC,'item','index','{{item.refund_no}}')
_(oRCC,bYCC)
var cHDC=_n('view')
_rz(z,cHDC,'class',21,e,s,gg)
var hIDC=_n('view')
_rz(z,hIDC,'class',22,e,s,gg)
var oJDC=_n('view')
_rz(z,oJDC,'class',23,e,s,gg)
var cKDC=_oz(z,24,e,s,gg)
_(oJDC,cKDC)
_(hIDC,oJDC)
var oLDC=_mz(z,'view',['bindtap',25,'class',1,'data-id',2],[],e,s,gg)
var lMDC=_oz(z,28,e,s,gg)
_(oLDC,lMDC)
_(hIDC,oLDC)
_(cHDC,hIDC)
var aNDC=_n('view')
_rz(z,aNDC,'class',29,e,s,gg)
var tODC=_mz(z,'view',['bindtap',30,'class',1,'data-id',2],[],e,s,gg)
var ePDC=_oz(z,33,e,s,gg)
_(tODC,ePDC)
_(aNDC,tODC)
var bQDC=_mz(z,'view',['bindtap',34,'class',1,'data-id',2],[],e,s,gg)
var oRDC=_oz(z,37,e,s,gg)
_(bQDC,oRDC)
_(aNDC,bQDC)
var xSDC=_mz(z,'view',['bindtap',38,'class',1,'data-id',2],[],e,s,gg)
var oTDC=_oz(z,41,e,s,gg)
_(xSDC,oTDC)
_(aNDC,xSDC)
_(cHDC,aNDC)
_(oRCC,cHDC)
_(r,oRCC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/refund/index.wxml'] = [$gwx97_XC_86, './train/pages/refund/index.wxml'];else __wxAppCode__['train/pages/refund/index.wxml'] = $gwx97_XC_86( './train/pages/refund/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/refund/index.wxss'] = setCssToHead([".",[1],"page{background-color:#f4f4f4;height:100%;min-height:100%;padding-top:",[0,20],"}\n.",[1],"page .",[1],"refund-info{background-color:#fff;font-size:",[0,30],";line-height:1;padding:",[0,30]," ",[0,28],"}\n.",[1],"page .",[1],"refund-info .",[1],"price-number{color:#ff7710}\n.",[1],"page .",[1],"ticket-list{background-color:#fff;margin-top:",[0,20],";padding-left:",[0,32],"}\n.",[1],"page .",[1],"ticket-list .",[1],"ticket{display:flex;padding:",[0,38]," ",[0,32]," ",[0,38]," 0}\n.",[1],"page .",[1],"ticket-list .",[1],"ticket:not(:last-child){border-bottom:",[0,1]," solid #e5e5e5}\n.",[1],"page .",[1],"ticket-list .",[1],"ticket .",[1],"info{flex:1;font-size:",[0,30],";line-height:1}\n.",[1],"page .",[1],"ticket-list .",[1],"ticket .",[1],"info .",[1],"price{align-items:center;display:flex}\n.",[1],"page .",[1],"ticket-list .",[1],"ticket .",[1],"info .",[1],"refund-price{color:#ff7710;font-size:",[0,26],"}\n.",[1],"page .",[1],"ticket-list .",[1],"ticket .",[1],"info .",[1],"refund-price .",[1],"price-num{font-size:",[0,40],";font-weight:700}\n.",[1],"page .",[1],"ticket-list .",[1],"ticket .",[1],"info .",[1],"time{color:#888;font-size:",[0,26],";line-height:1;margin-top:",[0,16],"}\n.",[1],"page .",[1],"ticket-list .",[1],"ticket .",[1],"states{color:#f24e4c;font-size:",[0,26],";line-height:",[0,66],";text-align:right;width:",[0,120],"}\n.",[1],"page .",[1],"questions .",[1],"header{color:#888;font-size:",[0,28],";padding:",[0,40]," ",[0,32]," ",[0,24],"}\n.",[1],"page .",[1],"questions .",[1],"header .",[1],"more{float:right;font-size:",[0,26],"}\n.",[1],"page .",[1],"questions .",[1],"header .",[1],"more:after{border-right:",[0,2]," solid #888;border-top:",[0,2]," solid #888;content:\x22\x22;display:inline-block;height:",[0,13],";opacity:.7;position:relative;top:",[0,-1],";transform:rotate(45deg);width:",[0,13],"}\n.",[1],"page .",[1],"questions .",[1],"header .",[1],"title{display:inline-block}\n.",[1],"page .",[1],"questions .",[1],"question-list{background-color:#fff;font-size:",[0,30],";line-height:1;padding-left:",[0,30],"}\n.",[1],"page .",[1],"questions .",[1],"question-list .",[1],"question-item{padding:",[0,30]," ",[0,32]," ",[0,30]," 0}\n.",[1],"page .",[1],"questions .",[1],"question-list .",[1],"question-item:not(:last-child){border-bottom:",[0,1]," solid #e5e5e5}\n.",[1],"page .",[1],"questions .",[1],"question-list .",[1],"question-item:after{border-right:1px solid #888;border-top:1px solid #888;content:\x22\x22;display:block;float:right;height:",[0,13],";opacity:.7;position:relative;top:",[0,8],";transform:rotate(45deg) skew(1deg,1deg);width:",[0,13],"}\n",],undefined,{path:"./train/pages/refund/index.wxss"});
}$gwx97_XC_87=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_87 || [];
function gz$gwx97_XC_87_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_87_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_87_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_87_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'voucher-info-page'])
Z([3,'voucher-info-list'])
Z([3,'voucher-info-item'])
Z([3,'title'])
Z([3,' 什么是抵用券？ '])
Z([3,'text'])
Z([3,' 抵用券（原名代金券）是美团网发行和认可的购物券，可以在美团消费付款时抵扣相应面值的金额。 '])
Z(z[2])
Z(z[3])
Z([3,' 如何获取抵用券？ '])
Z(z[5])
Z([3,' 美团手机客户端和网站会不定期推出秒杀活动，手机用户可以经常打开美团手机客户端，关注弹出的活动通知，机会不容错过！ '])
Z(z[2])
Z(z[3])
Z([3,' 如何使用抵用券？ '])
Z(z[5])
Z([3,' 在网站和手机端付款时，都可以选择使用抵用券，输入抵用券密码验证通过后，抵扣相应的金额。 '])
Z(z[2])
Z(z[3])
Z([3,' 抵用券找零兑现吗？ '])
Z(z[5])
Z([3,' 抵用券不找零，不兑现。付款时抵用券会被优先使用，不足支付时才会使用美团余额。 '])
Z([3,'make-phone-call'])
Z([3,' 美团客服电话：'])
Z([3,'handleMakePhoneCall'])
Z([3,'phone'])
Z([a,[[7],[3,'phoneNumber']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_87_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_87_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_87=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_87=true;
var x=['./train/pages/voucher-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_87_1()
var cVDC=_n('view')
_rz(z,cVDC,'class',0,e,s,gg)
var hWDC=_n('view')
_rz(z,hWDC,'class',1,e,s,gg)
var oXDC=_n('view')
_rz(z,oXDC,'class',2,e,s,gg)
var cYDC=_n('view')
_rz(z,cYDC,'class',3,e,s,gg)
var oZDC=_oz(z,4,e,s,gg)
_(cYDC,oZDC)
_(oXDC,cYDC)
var l1DC=_n('view')
_rz(z,l1DC,'class',5,e,s,gg)
var a2DC=_oz(z,6,e,s,gg)
_(l1DC,a2DC)
_(oXDC,l1DC)
_(hWDC,oXDC)
var t3DC=_n('view')
_rz(z,t3DC,'class',7,e,s,gg)
var e4DC=_n('view')
_rz(z,e4DC,'class',8,e,s,gg)
var b5DC=_oz(z,9,e,s,gg)
_(e4DC,b5DC)
_(t3DC,e4DC)
var o6DC=_n('view')
_rz(z,o6DC,'class',10,e,s,gg)
var x7DC=_oz(z,11,e,s,gg)
_(o6DC,x7DC)
_(t3DC,o6DC)
_(hWDC,t3DC)
var o8DC=_n('view')
_rz(z,o8DC,'class',12,e,s,gg)
var f9DC=_n('view')
_rz(z,f9DC,'class',13,e,s,gg)
var c0DC=_oz(z,14,e,s,gg)
_(f9DC,c0DC)
_(o8DC,f9DC)
var hAEC=_n('view')
_rz(z,hAEC,'class',15,e,s,gg)
var oBEC=_oz(z,16,e,s,gg)
_(hAEC,oBEC)
_(o8DC,hAEC)
_(hWDC,o8DC)
var cCEC=_n('view')
_rz(z,cCEC,'class',17,e,s,gg)
var oDEC=_n('view')
_rz(z,oDEC,'class',18,e,s,gg)
var lEEC=_oz(z,19,e,s,gg)
_(oDEC,lEEC)
_(cCEC,oDEC)
var aFEC=_n('view')
_rz(z,aFEC,'class',20,e,s,gg)
var tGEC=_oz(z,21,e,s,gg)
_(aFEC,tGEC)
_(cCEC,aFEC)
_(hWDC,cCEC)
_(cVDC,hWDC)
var eHEC=_n('view')
_rz(z,eHEC,'class',22,e,s,gg)
var bIEC=_oz(z,23,e,s,gg)
_(eHEC,bIEC)
var oJEC=_mz(z,'text',['bind:tap',24,'class',1],[],e,s,gg)
var xKEC=_oz(z,26,e,s,gg)
_(oJEC,xKEC)
_(eHEC,oJEC)
_(cVDC,eHEC)
_(r,cVDC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_87";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_87();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/voucher-info/index.wxml'] = [$gwx97_XC_87, './train/pages/voucher-info/index.wxml'];else __wxAppCode__['train/pages/voucher-info/index.wxml'] = $gwx97_XC_87( './train/pages/voucher-info/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/voucher-info/index.wxss'] = setCssToHead([".",[1],"voucher-info-page{background-color:#fff;height:100%;overflow:hidden auto;width:100%}\n.",[1],"voucher-info-list{color:#666;line-height:1.4;margin-bottom:",[0,50],";padding:",[0,50]," ",[0,60],"}\n.",[1],"voucher-info-item + .",[1],"voucher-info-item{margin-top:",[0,60],"}\n.",[1],"voucher-info-item \x3e .",[1],"title{color:#333;font-size:",[0,30],";margin-bottom:",[0,20],";text-align:left}\n.",[1],"voucher-info-item \x3e .",[1],"text{color:#666;font-size:",[0,26],";margin-left:",[0,28],";text-align:left}\n.",[1],"make-phone-call{color:#333;font-size:15px;padding:0 30px;text-align:left}\n.",[1],"make-phone-call \x3e .",[1],"phone{color:var(--active-color)}\n",],undefined,{path:"./train/pages/voucher-info/index.wxss"});
}$gwx97_XC_88=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_88 || [];
function gz$gwx97_XC_88_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_88_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_88_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_88_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'voucher']])
Z([3,'handleTap'])
Z([a,[3,'voucher-item '],[[2,'?:'],[[7],[3,'isChecked']],[1,'active'],[1,'']]])
Z([3,'check'])
Z([3,'left'])
Z([3,'body'])
Z([3,'price'])
Z([3,'rmb'])
Z([3,'¥'])
Z([a,[[6],[[7],[3,'voucher']],[3,'value_f']]])
Z([3,'info'])
Z([a,[3,' 满'],[[6],[[7],[3,'voucher']],[3,'minMoney_f']],[3,'元可用 ']])
Z([3,'footer'])
Z([a,[3,' '],[[6],[[7],[3,'voucher']],[3,'deadlineDesc']],[3,' ']])
Z([3,'right'])
Z(z[5])
Z([3,'title'])
Z([a,z[13][1],[[6],[[7],[3,'voucher']],[3,'title']],z[13][1]])
Z(z[10])
Z([a,z[13][1],[[6],[[7],[3,'voucher']],[3,'activeRuleDesc']],z[13][1]])
Z(z[12])
Z([a,z[13][1],[[6],[[7],[3,'voucher']],[3,'endTimeDesc']],z[13][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_88_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_88_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_88=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_88=true;
var x=['./train/pages/voucher/components/voucher/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_88_1()
var fMEC=_v()
_(r,fMEC)
if(_oz(z,0,e,s,gg)){fMEC.wxVkey=1
var cNEC=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var hOEC=_n('view')
_rz(z,hOEC,'class',3,e,s,gg)
_(cNEC,hOEC)
var oPEC=_n('view')
_rz(z,oPEC,'class',4,e,s,gg)
var cQEC=_n('view')
_rz(z,cQEC,'class',5,e,s,gg)
var oREC=_n('view')
_rz(z,oREC,'class',6,e,s,gg)
var lSEC=_n('text')
_rz(z,lSEC,'class',7,e,s,gg)
var aTEC=_oz(z,8,e,s,gg)
_(lSEC,aTEC)
_(oREC,lSEC)
var tUEC=_n('text')
var eVEC=_oz(z,9,e,s,gg)
_(tUEC,eVEC)
_(oREC,tUEC)
_(cQEC,oREC)
var bWEC=_n('view')
_rz(z,bWEC,'class',10,e,s,gg)
var oXEC=_oz(z,11,e,s,gg)
_(bWEC,oXEC)
_(cQEC,bWEC)
_(oPEC,cQEC)
var xYEC=_n('view')
_rz(z,xYEC,'class',12,e,s,gg)
var oZEC=_oz(z,13,e,s,gg)
_(xYEC,oZEC)
_(oPEC,xYEC)
_(cNEC,oPEC)
var f1EC=_n('view')
_rz(z,f1EC,'class',14,e,s,gg)
var c2EC=_n('view')
_rz(z,c2EC,'class',15,e,s,gg)
var h3EC=_n('view')
_rz(z,h3EC,'class',16,e,s,gg)
var o4EC=_oz(z,17,e,s,gg)
_(h3EC,o4EC)
_(c2EC,h3EC)
var c5EC=_n('view')
_rz(z,c5EC,'class',18,e,s,gg)
var o6EC=_oz(z,19,e,s,gg)
_(c5EC,o6EC)
_(c2EC,c5EC)
_(f1EC,c2EC)
var l7EC=_n('view')
_rz(z,l7EC,'class',20,e,s,gg)
var a8EC=_oz(z,21,e,s,gg)
_(l7EC,a8EC)
_(f1EC,l7EC)
_(cNEC,f1EC)
_(fMEC,cNEC)
}
fMEC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_88";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_88();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/voucher/components/voucher/index.wxml'] = [$gwx97_XC_88, './train/pages/voucher/components/voucher/index.wxml'];else __wxAppCode__['train/pages/voucher/components/voucher/index.wxml'] = $gwx97_XC_88( './train/pages/voucher/components/voucher/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/voucher/components/voucher/index.wxss'] = setCssToHead([".",[1],"voucher-item{background:#fff;border:0;border-radius:",[0,12],";box-sizing:border-box;display:flex;height:",[0,232],";overflow:hidden;position:relative}\n.",[1],"voucher-item::after{border:",[0,1]," solid #d9d9d9;border-radius:",[0,24],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%;z-index:1}\n.",[1],"voucher-item + .",[1],"voucher-item{margin-top:",[0,42],"}\n.",[1],"voucher-item \x3e .",[1],"check{background:#ff9a14;box-sizing:border-box;display:none;height:",[0,92],";padding:",[0,20]," ",[0,8],";position:absolute;right:",[0,-46],";top:",[0,-46],";transform:rotate(-45deg);width:",[0,92],"}\n.",[1],"voucher-item \x3e .",[1],"check::after{border-bottom:",[0,4]," solid #fff;border-left:",[0,4]," solid #fff;box-sizing:border-box;content:\x22\x22;display:inline-block;height:",[0,12],";width:",[0,20],";z-index:3}\n.",[1],"voucher-item.",[1],"active \x3e .",[1],"check{display:inline-block}\n.",[1],"voucher-item .",[1],"footer{background:#f7f7f7;color:#999;font-size:",[0,24],";height:",[0,58],";letter-spacing:0;line-height:",[0,58],"}\n.",[1],"voucher-item \x3e .",[1],"left{border-right:",[0,4]," dotted #e6e6e6;display:flex;flex-direction:column;position:relative;text-align:center;width:",[0,206],"}\n.",[1],"voucher-item \x3e .",[1],"left::after,.",[1],"voucher-item \x3e .",[1],"left::before{background:#fff;border-bottom:",[0,1]," solid #d9d9d9;border-left:",[0,1]," solid #d9d9d9;border-radius:50%;box-sizing:border-box;content:\x22\x22;height:",[0,28],";position:absolute;right:0;width:",[0,28],";z-index:2}\n.",[1],"voucher-item \x3e .",[1],"left::before{top:0;transform:translate(50%,-50%) rotate(-45deg)}\n.",[1],"voucher-item \x3e .",[1],"left::after{bottom:0;transform:translate(50%,50%) rotate(135deg)}\n.",[1],"voucher-item \x3e .",[1],"left .",[1],"body{flex:1;padding-top:",[0,26],"}\n.",[1],"voucher-item \x3e .",[1],"left .",[1],"price{align-items:flex-end;color:#ff6838;font-size:",[0,90],";letter-spacing:0;line-height:1;margin-bottom:",[0,12],"}\n.",[1],"voucher-item \x3e .",[1],"left .",[1],"info{color:#999;font-size:",[0,24],";letter-spacing:0}\n.",[1],"voucher-item \x3e .",[1],"left .",[1],"rmb{font-size:",[0,40],"}\n.",[1],"voucher-item \x3e .",[1],"right{display:flex;flex:1;flex-direction:column}\n.",[1],"voucher-item \x3e .",[1],"right \x3e .",[1],"body{flex:1;padding-left:",[0,40],";padding-top:",[0,32],"}\n.",[1],"voucher-item \x3e .",[1],"right .",[1],"title{color:#333;font-size:",[0,32],";letter-spacing:0;line-height:",[0,44],";margin-bottom:",[0,6],"}\n.",[1],"voucher-item \x3e .",[1],"right .",[1],"info{color:#999;font-size:",[0,24],";letter-spacing:0;line-height:",[0,34],"}\n.",[1],"voucher-item \x3e .",[1],"right \x3e .",[1],"footer{padding-left:",[0,40],"}\n.",[1],"voucher-item.",[1],"disabled .",[1],"footer{color:hsla(0,0%,60%,.5)}\n.",[1],"voucher-item.",[1],"disabled \x3e .",[1],"left .",[1],"price{color:hsla(0,0%,40%,.5)}\n.",[1],"voucher-item.",[1],"disabled \x3e .",[1],"left .",[1],"info{color:hsla(0,0%,60%,.5)}\n.",[1],"voucher-item.",[1],"disabled \x3e .",[1],"right .",[1],"title{color:rgba(51,51,51,.5)}\n.",[1],"voucher-item.",[1],"disabled \x3e .",[1],"right .",[1],"info{color:hsla(0,0%,60%,.5)}\n",],undefined,{path:"./train/pages/voucher/components/voucher/index.wxss"});
}$gwx97_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_89 || [];
function gz$gwx97_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'full-page'])
Z([[6],[[7],[3,'vouchers']],[3,'length']])
Z([3,'page-main'])
Z([3,'description'])
Z([a,[[7],[3,'description']]])
Z([3,'page-content'])
Z([3,'voucher-group-list'])
Z([3,'group'])
Z([[7],[3,'voucherTypeList']])
Z([3,'index'])
Z([3,'voucher-group'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'group']],[3,'typeTitle']]])
Z([3,'icon'])
Z([a,[[6],[[7],[3,'group']],[3,'iconText']]])
Z([3,'idx'])
Z([[6],[[7],[3,'group']],[3,'list']])
Z(z[15])
Z([3,'handleTapVoucher'])
Z([[7],[3,'index']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'code']],[[6],[[7],[3,'voucher']],[3,'code']]])
Z([[7],[3,'item']])
Z([3,'voucher-page-footer'])
Z([[2,'&&'],[[7],[3,'voucher']],[[6],[[7],[3,'voucher']],[3,'value_f']]])
Z([3,'info'])
Z([3,' 已选择火车票'])
Z([3,'strong'])
Z([a,[[6],[[7],[3,'voucher']],[3,'value_f']],[3,'元']])
Z([3,'优惠 '])
Z(z[24])
Z([3,'未选择活动'])
Z([3,'handleSubmit'])
Z([3,'button'])
Z([3,'default'])
Z([3,'确定'])
Z([3,'safe-area'])
Z([3,'empty-page'])
Z([3,'img'])
Z([3,'https://p0.meituan.net/codeman/ef26fe1419714d964becf1d0cda0ec8e16432.png'])
Z([3,'header'])
Z([3,'该单没有可以使用的抵用券'])
Z([3,'handleEmptyInfoTap'])
Z(z[24])
Z([3,' 如何获取抵用券 '])
Z([3,'iconfont icon-CombinedShape'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_89=true;
var x=['./train/pages/voucher/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_89_1()
var e0EC=_n('view')
_rz(z,e0EC,'class',0,e,s,gg)
var bAFC=_v()
_(e0EC,bAFC)
if(_oz(z,1,e,s,gg)){bAFC.wxVkey=1
var oBFC=_n('view')
_rz(z,oBFC,'class',2,e,s,gg)
var xCFC=_n('view')
_rz(z,xCFC,'class',3,e,s,gg)
var oDFC=_oz(z,4,e,s,gg)
_(xCFC,oDFC)
_(oBFC,xCFC)
var fEFC=_n('view')
_rz(z,fEFC,'class',5,e,s,gg)
var cFFC=_n('view')
_rz(z,cFFC,'class',6,e,s,gg)
var hGFC=_v()
_(cFFC,hGFC)
var oHFC=function(oJFC,cIFC,lKFC,gg){
var tMFC=_n('view')
_rz(z,tMFC,'class',10,oJFC,cIFC,gg)
var eNFC=_n('view')
_rz(z,eNFC,'class',11,oJFC,cIFC,gg)
var bOFC=_n('text')
var oPFC=_oz(z,12,oJFC,cIFC,gg)
_(bOFC,oPFC)
_(eNFC,bOFC)
var xQFC=_n('text')
_rz(z,xQFC,'class',13,oJFC,cIFC,gg)
var oRFC=_oz(z,14,oJFC,cIFC,gg)
_(xQFC,oRFC)
_(eNFC,xQFC)
_(tMFC,eNFC)
var fSFC=_n('view')
var cTFC=_v()
_(fSFC,cTFC)
var hUFC=function(cWFC,oVFC,oXFC,gg){
var aZFC=_mz(z,'voucher-item',['bind:ontap',18,'data-type-index',1,'isChecked',2,'voucher',3],[],cWFC,oVFC,gg)
_(oXFC,aZFC)
return oXFC
}
cTFC.wxXCkey=4
_2z(z,16,hUFC,oJFC,cIFC,gg,cTFC,'item','idx','idx')
_(tMFC,fSFC)
_(lKFC,tMFC)
return lKFC
}
hGFC.wxXCkey=4
_2z(z,8,oHFC,e,s,gg,hGFC,'group','index','index')
_(fEFC,cFFC)
_(oBFC,fEFC)
var t1FC=_n('view')
_rz(z,t1FC,'class',22,e,s,gg)
var e2FC=_v()
_(t1FC,e2FC)
if(_oz(z,23,e,s,gg)){e2FC.wxVkey=1
var b3FC=_n('view')
_rz(z,b3FC,'class',24,e,s,gg)
var o4FC=_oz(z,25,e,s,gg)
_(b3FC,o4FC)
var x5FC=_n('text')
_rz(z,x5FC,'class',26,e,s,gg)
var o6FC=_oz(z,27,e,s,gg)
_(x5FC,o6FC)
_(b3FC,x5FC)
var f7FC=_oz(z,28,e,s,gg)
_(b3FC,f7FC)
_(e2FC,b3FC)
}
else{e2FC.wxVkey=2
var c8FC=_n('view')
_rz(z,c8FC,'class',29,e,s,gg)
var h9FC=_oz(z,30,e,s,gg)
_(c8FC,h9FC)
_(e2FC,c8FC)
}
var o0FC=_mz(z,'button',['bindtap',31,'class',1,'type',2],[],e,s,gg)
var cAGC=_oz(z,34,e,s,gg)
_(o0FC,cAGC)
_(t1FC,o0FC)
e2FC.wxXCkey=1
_(oBFC,t1FC)
var oBGC=_n('view')
_rz(z,oBGC,'class',35,e,s,gg)
_(oBFC,oBGC)
_(bAFC,oBFC)
}
else{bAFC.wxVkey=2
var lCGC=_n('view')
_rz(z,lCGC,'class',36,e,s,gg)
var aDGC=_mz(z,'image',['class',37,'src',1],[],e,s,gg)
_(lCGC,aDGC)
var tEGC=_n('view')
_rz(z,tEGC,'class',39,e,s,gg)
var eFGC=_oz(z,40,e,s,gg)
_(tEGC,eFGC)
_(lCGC,tEGC)
var bGGC=_mz(z,'view',['bind:tap',41,'class',1],[],e,s,gg)
var oHGC=_oz(z,43,e,s,gg)
_(bGGC,oHGC)
var xIGC=_n('text')
_rz(z,xIGC,'class',44,e,s,gg)
_(bGGC,xIGC)
_(lCGC,bGGC)
_(bAFC,lCGC)
}
bAFC.wxXCkey=1
bAFC.wxXCkey=3
bAFC.wxXCkey=3
_(r,e0EC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_89";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/voucher/index.wxml'] = [$gwx97_XC_89, './train/pages/voucher/index.wxml'];else __wxAppCode__['train/pages/voucher/index.wxml'] = $gwx97_XC_89( './train/pages/voucher/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/voucher/index.wxss'] = setCssToHead([".",[1],"full-page{--active-color:#ff9a14;box-sizing:border-box;padding-bottom:0;padding-top:constant(safe-area-inset-top);position:relative}\n.",[1],"full-page,.",[1],"page-main{display:flex;flex-direction:column;height:100%}\n.",[1],"page-main{overflow:hidden auto;width:100%}\n.",[1],"page-main \x3e .",[1],"description{background:#fff;color:#999;font-size:",[0,26],";letter-spacing:0;padding:",[0,26]," ",[0,30],";position:relative}\n.",[1],"page-main \x3e .",[1],"description::before{border-bottom:",[0,1]," solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scaleY(.5) translateZ(0);transform-origin:left bottom;width:100%}\n.",[1],"page-content{flex:1;overflow-y:auto}\n.",[1],"voucher-group-list{background-color:#fff;margin:",[0,20]," 0}\n.",[1],"voucher-group{padding:",[0,30]," ",[0,30]," ",[0,40],";position:relative}\n.",[1],"voucher-group::before{border:",[0,1]," solid #e6e6e6;content:\x22\x22;height:200%;left:0;pointer-events:none;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n.",[1],"voucher-group \x3e .",[1],"title{align-items:center;color:#4d4d4d;display:flex;font-size:",[0,32],";letter-spacing:0;margin-bottom:",[0,32],"}\n.",[1],"voucher-group \x3e .",[1],"title \x3e .",[1],"icon{border-radius:",[0,4],";color:var(--active-color);display:inline-block;font-size:",[0,22],";height:",[0,32],";line-height:",[0,32],";margin-left:",[0,16],";position:relative;text-align:center;width:",[0,32],"}\n.",[1],"voucher-group \x3e .",[1],"title \x3e .",[1],"icon::after{border:",[0,2]," solid;box-sizing:border-box;content:\x22\x22;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n.",[1],"voucher-page-footer{align-items:center;background:#fff;display:flex;height:",[0,106],";justify-content:space-between;padding:",[0,12]," ",[0,12]," ",[0,12]," ",[0,30],";position:relative}\n.",[1],"safe-area{height:0;height:calc(constant(safe-area-inset-bottom) / 2);height:calc(env(safe-area-inset-bottom) / 2)}\n.",[1],"voucher-page-footer::before{border-top:1px solid #e6e6e6;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n.",[1],"voucher-page-footer \x3e .",[1],"info{color:#666;font-size:",[0,30],";letter-spacing:0}\n.",[1],"voucher-page-footer .",[1],"strong{color:var(--active-color)}\n.",[1],"voucher-page-footer \x3e .",[1],"button{background-image:linear-gradient(-180deg,#ffa333,#ff8f36);border-radius:",[0,6],";color:#fff;display:inline-block;font-size:",[0,34],";letter-spacing:0;margin-left:0;margin-right:0;padding-left:0;padding-right:0;width:",[0,194],"}\n.",[1],"empty-page{background-color:#fff;padding-bottom:",[0,200],";text-align:center}\n.",[1],"empty-page \x3e .",[1],"img{height:",[0,260],";margin-bottom:50px;width:",[0,350],"}\n.",[1],"empty-page \x3e .",[1],"header{color:#999;font-size:",[0,30],";letter-spacing:",[0,.08],";margin-bottom:",[0,18],"}\n.",[1],"empty-page \x3e .",[1],"info{color:#608ae6;font-size:",[0,26],";letter-spacing:",[0,.06],"}\n.",[1],"empty-page \x3e .",[1],"info \x3e .",[1],"iconfont{font-size:",[0,26],";margin-left:",[0,6],"}\n",],undefined,{path:"./train/pages/voucher/index.wxss"});
}$gwx97_XC_90=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_90 || [];
function gz$gwx97_XC_90_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_90_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_90_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_90_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([[7],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_90_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_90_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_90=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_90=true;
var x=['./train/pages/webview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_90_1()
var fKGC=_n('view')
_rz(z,fKGC,'class',0,e,s,gg)
var cLGC=_n('web-view')
_rz(z,cLGC,'src',1,e,s,gg)
_(fKGC,cLGC)
_(r,fKGC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_90";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_90();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/webview/index.wxml'] = [$gwx97_XC_90, './train/pages/webview/index.wxml'];else __wxAppCode__['train/pages/webview/index.wxml'] = $gwx97_XC_90( './train/pages/webview/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/webview/index.wxss'] = setCssToHead([],undefined,{path:"./train/pages/webview/index.wxss"});
}$gwx97_XC_91=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_91 || [];
function gz$gwx97_XC_91_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_91_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_91_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_91_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wechat-withhold-page'])
Z([3,'wechat-withhold-tips'])
Z([3,'购票成功后自动扣款'])
Z([3,'wechat-info'])
Z([3,'icon'])
Z([3,'text'])
Z([3,'微信支付授权扣款'])
Z([3,'handleButtonTap'])
Z([3,'button'])
Z([3,'primary'])
Z([3,' 去开通 '])
Z([3,'service-agreement'])
Z([3,'同意'])
Z([3,'handleLinkTap'])
Z([3,'link'])
Z([3,'《代扣服务协议》'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_91_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_91_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_91=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_91=true;
var x=['./train/pages/wechat-withhold/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_91_1()
var oNGC=_n('view')
_rz(z,oNGC,'class',0,e,s,gg)
var cOGC=_n('view')
_rz(z,cOGC,'class',1,e,s,gg)
var oPGC=_oz(z,2,e,s,gg)
_(cOGC,oPGC)
_(oNGC,cOGC)
var lQGC=_n('view')
_rz(z,lQGC,'class',3,e,s,gg)
var aRGC=_n('view')
_rz(z,aRGC,'class',4,e,s,gg)
_(lQGC,aRGC)
var tSGC=_n('text')
_rz(z,tSGC,'class',5,e,s,gg)
var eTGC=_oz(z,6,e,s,gg)
_(tSGC,eTGC)
_(lQGC,tSGC)
_(oNGC,lQGC)
var bUGC=_mz(z,'button',['bindtap',7,'class',1,'type',2],[],e,s,gg)
var oVGC=_oz(z,10,e,s,gg)
_(bUGC,oVGC)
_(oNGC,bUGC)
var xWGC=_n('view')
_rz(z,xWGC,'class',11,e,s,gg)
var oXGC=_n('text')
var fYGC=_oz(z,12,e,s,gg)
_(oXGC,fYGC)
_(xWGC,oXGC)
var cZGC=_mz(z,'text',['bind:tap',13,'class',1],[],e,s,gg)
var h1GC=_oz(z,15,e,s,gg)
_(cZGC,h1GC)
_(xWGC,cZGC)
_(oNGC,xWGC)
_(r,oNGC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_91";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_91();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/wechat-withhold/index.wxml'] = [$gwx97_XC_91, './train/pages/wechat-withhold/index.wxml'];else __wxAppCode__['train/pages/wechat-withhold/index.wxml'] = $gwx97_XC_91( './train/pages/wechat-withhold/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/wechat-withhold/index.wxss'] = setCssToHead([".",[1],"wechat-withhold-page{background-color:#fff;box-sizing:border-box;display:flex;flex-direction:column;height:100%;padding:",[0,20],";position:relative;width:100%}\n.",[1],"wechat-withhold-tips{color:#999;font-family:PingFangSC-Regular;font-size:",[0,28],";height:",[0,34],";margin-top:",[0,8],"}\n.",[1],"wechat-info{align-items:center;background-color:#fff;border-radius:",[0,8],";display:flex;height:",[0,120],";margin-top:",[0,20],";width:100%}\n.",[1],"wechat-info \x3e .",[1],"icon{background-image:url(\x22https://p1.meituan.net/travelcube/a3038479151d6db3a8ebcccb60caf287752.png@20w_20h_80q\x22);background-repeat:no-repeat;background-size:100% 100%;height:",[0,40],";margin-left:",[0,20],";margin-right:",[0,10],";width:",[0,40],"}\n.",[1],"wechat-info \x3e .",[1],"text{color:#333;flex:1;font-family:PingFangSC-Medium;font-size:",[0,34],";line-height:",[0,120],"}\n.",[1],"button{background-image:linear-gradient(90deg,#ffa333,#ff8f36);border-radius:",[0,8],";color:#fff;font-size:",[0,34],";height:",[0,90],";letter-spacing:",[0,.08],";line-height:",[0,90],";margin-bottom:",[0,20],";margin-top:",[0,20],";text-align:center;width:100%}\n.",[1],"button,.",[1],"service-agreement{font-family:PingFangSC-Regular}\n.",[1],"service-agreement{color:#999;font-size:",[0,28],";height:",[0,34],"}\n.",[1],"service-agreement \x3e .",[1],"link{color:blue;display:inline-block;height:",[0,34],"}\n",],undefined,{path:"./train/pages/wechat-withhold/index.wxss"});
}$gwx97_XC_92=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_92 || [];
function gz$gwx97_XC_92_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_92_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_92_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_92_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([[7],[3,'canIUseWebView']])
Z([3,'getMessage'])
Z([3,'webview'])
Z([[7],[3,'url']])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([3,'content'])
Z([3,'内容加载中，请稍候'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_92_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_92_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_92=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_92=true;
var x=['./train/pages/yoda-middle/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_92_1()
var c3GC=_n('view')
_rz(z,c3GC,'class',0,e,s,gg)
var o4GC=_v()
_(c3GC,o4GC)
if(_oz(z,1,e,s,gg)){o4GC.wxVkey=1
var a6GC=_mz(z,'web-view',['bindmessage',2,'id',1,'src',2],[],e,s,gg)
_(o4GC,a6GC)
}
var l5GC=_v()
_(c3GC,l5GC)
if(_oz(z,5,e,s,gg)){l5GC.wxVkey=1
var t7GC=_n('view')
_rz(z,t7GC,'class',6,e,s,gg)
var e8GC=_n('text')
var b9GC=_oz(z,7,e,s,gg)
_(e8GC,b9GC)
_(t7GC,e8GC)
_(l5GC,t7GC)
}
o4GC.wxXCkey=1
l5GC.wxXCkey=1
_(r,c3GC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_92";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_92();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/yoda-middle/index.wxml'] = [$gwx97_XC_92, './train/pages/yoda-middle/index.wxml'];else __wxAppCode__['train/pages/yoda-middle/index.wxml'] = $gwx97_XC_92( './train/pages/yoda-middle/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/yoda-middle/index.wxss'] = setCssToHead([".",[1],"page{background-color:#fff;box-sizing:border-box;display:flex;flex-direction:column;height:100%;position:relative;width:100%}\n.",[1],"content{margin:auto;text-align:center}\n",],undefined,{path:"./train/pages/yoda-middle/index.wxss"});
}